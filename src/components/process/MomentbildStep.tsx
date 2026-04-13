import { useState, useCallback, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, RefreshCw } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import type { SliderValues } from "@/pages/Process";
import laughingBrain from "@/assets/laughing-brain.jpg";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations, t } from "@/lib/i18n/translations";

interface Props {
  sliderValues: SliderValues;
  freitext: string;
  momentbildUrl: string | null;
  onImageGenerated: (payload: { imageUrl: string; imagePath: string }) => void;
  onNext: () => void;
  onBack: () => void;
}

const vibrate = (pattern: number | number[]) => {
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    navigator.vibrate(pattern);
  }
};

const haptic = () => vibrate(8);

const heartbeatPattern = [80, 120, 80, 600, 80, 120, 80, 600, 80, 120, 80, 600];
const joyPattern = Array(25).fill([40, 60]).flat();
const IMAGE_REQUEST_TIMEOUT_MS = 90000;
const configuredImageQuality = (import.meta.env.VITE_IMAGE_QUALITY ?? "low") as "low" | "medium" | "high";

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number, message: string): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(message)), timeoutMs);
  });
  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function normalizeImageGenerationError(error: unknown, fallback: string): Promise<string> {
  if (!(error instanceof Error)) return fallback;

  const maybeResponse = (error as Error & { context?: unknown }).context;
  if (maybeResponse instanceof Response) {
    let serverMessage = "";
    try {
      const payload = await maybeResponse.clone().json() as { error?: unknown };
      if (typeof payload?.error === "string" && payload.error.trim().length > 0) {
        serverMessage = payload.error.trim();
      }
    } catch {
      try {
        serverMessage = (await maybeResponse.clone().text()).trim();
      } catch {
        serverMessage = "";
      }
    }

    if (maybeResponse.status === 401) {
      return "Sitzung nicht gueltig. Bitte App neu starten und erneut versuchen.";
    }
    if (maybeResponse.status === 403) {
      return serverMessage || "Zugriff blockiert (403). Bitte spaeter erneut versuchen.";
    }
    if (maybeResponse.status === 429) {
      return serverMessage || "Zu viele Anfragen. Bitte kurz warten und erneut versuchen.";
    }

    return serverMessage || `Serverfehler (${maybeResponse.status}). Bitte erneut versuchen.`;
  }

  const lower = error.message.toLowerCase();
  if (lower.includes("failed to send a request to the edge function") || lower.includes("failed to fetch")) {
    return "Verbindung zur Bildgenerierung fehlgeschlagen. Bitte Internetverbindung pruefen und erneut versuchen.";
  }
  return error.message;
}

function isUnauthorizedError(error: unknown): boolean {
  if (!(error instanceof Error)) return false;
  const maybeResponse = (error as Error & { context?: unknown }).context;
  return maybeResponse instanceof Response && maybeResponse.status === 401;
}

async function ensureValidSession(): Promise<void> {
  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (session) {
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();
    if (!userError && user) {
      return;
    }
  }

  // Best effort: if anonymous login fails we still try server-side fallback without session.
  await supabase.auth.signOut();
  await supabase.auth.signInAnonymously();
}

async function invokeGenerateImage(
  payload: { sliderValues: SliderValues; freitext: string; type: "momentbild"; imageQuality: "low" | "medium" | "high" },
) {
  const {
    data: { session },
  } = await supabase.auth.getSession();
  if (!session?.access_token) {
    const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-image`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const httpError = new Error("Edge Function returned a non-2xx status code") as Error & { context?: Response };
      httpError.context = response;
      return { data: null, error: httpError };
    }

    const data = await response.json();
    return { data, error: null };
  }

  const response = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/generate-image`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY,
      Authorization: `Bearer ${session.access_token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const httpError = new Error("Edge Function returned a non-2xx status code") as Error & { context?: Response };
    httpError.context = response;
    return { data: null, error: httpError };
  }

  const data = await response.json();
  return { data, error: null };
}

function isPositiveState(v: SliderValues): boolean {
  const positiveSum = v.druck_freiheit + v.starre_bewegung + v.dunkel_licht;
  return positiveSum / 3 > 60;
}

export const MomentbildStep = ({ sliderValues, freitext, momentbildUrl, onImageGenerated, onNext, onBack }: Props) => {
  const [loading, setLoading] = useState(false);
  const [weaving, setWeaving] = useState(false);
  const [revealing, setRevealing] = useState(false);
  const [showReward, setShowReward] = useState(false);
  const [rewardExiting, setRewardExiting] = useState(false);
  const [rewardDone, setRewardDone] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const { toast } = useToast();
  const { lang } = useLanguage();
  const tr = translations.momentbild;

  const triggerReward = useCallback(() => {
    setShowReward(true);
    vibrate(joyPattern);
    setTimeout(() => {
      vibrate(0);
      setRewardExiting(true);
      setTimeout(() => {
        setShowReward(false);
        setRewardExiting(false);
        setRewardDone(true);
      }, 800);
    }, 5000);
  }, []);

  const generateImage = async () => {
    haptic();
    setWeaving(true);
    setLoading(true);
    setRewardDone(false);
    setShowReward(false);
    setRewardExiting(false);

    vibrate(heartbeatPattern);

    try {
      await ensureValidSession();

      const apiPromise = withTimeout(
        invokeGenerateImage({ sliderValues, freitext, type: "momentbild", imageQuality: configuredImageQuality }),
        IMAGE_REQUEST_TIMEOUT_MS,
        "Die Bildgenerierung dauert zu lange. Bitte erneut versuchen.",
      );
      const delayPromise = new Promise((r) => setTimeout(r, 3000));
      let [{ data, error }] = await Promise.all([apiPromise, delayPromise]);

      if (error && isUnauthorizedError(error)) {
        await ensureValidSession();

        const retryResult = await withTimeout(
          invokeGenerateImage({ sliderValues, freitext, type: "momentbild", imageQuality: configuredImageQuality }),
          IMAGE_REQUEST_TIMEOUT_MS,
          "Die Bildgenerierung dauert zu lange. Bitte erneut versuchen.",
        );
        data = retryResult.data;
        error = retryResult.error;
      }

      if (error) throw error;
      if (!data?.imageUrl || !data?.imagePath) throw new Error(t(tr.noImage, lang));

      vibrate(0);
      setWeaving(false);
      setRevealing(true);
      onImageGenerated({ imageUrl: data.imageUrl, imagePath: data.imagePath });

      setTimeout(() => {
        setRevealing(false);
        if (isPositiveState(sliderValues)) {
          setTimeout(() => triggerReward(), 800);
        } else {
          setRewardDone(true);
        }
      }, 1200);
    } catch (e: unknown) {
      vibrate(0);
      setWeaving(false);
      setRewardDone(true);
      toast({
        title: t(tr.errorTitle, lang),
        description: await normalizeImageGenerationError(e, t(tr.errorDesc, lang)),
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const placeholderStyle = useMemo(() => ({
    background: `radial-gradient(ellipse at 45% 45%, 
      hsla(25, 70%, 50%, 0.9) 0%, 
      hsla(40, 60%, 38%, 0.7) 40%, 
      hsla(150, 30%, 12%, 0.95) 100%)`,
    animation: "momentPlaceholderPulse 4s ease-in-out infinite",
  }), []);

  const buttonsReady = !momentbildUrl || rewardDone;

  const handleNext = () => {
    haptic();
    setFadingOut(true);
    setTimeout(() => onNext(), 600);
  };

  const handleBack = () => {
    haptic();
    onBack();
  };

  return (
    <div
      className="flex flex-col items-center w-full max-w-[430px] mx-auto px-5 pb-safe transition-opacity duration-500 overflow-x-hidden pt-[1cm]"
      style={{ opacity: fadingOut ? 0 : 1, transform: fadingOut ? "translateY(12px)" : "translateY(0)", transition: "opacity 0.5s ease-out, transform 0.5s ease-out" }}
    >
      <div className="text-center mb-4 sm:mb-8">
        <h1 className="font-serif font-light text-[hsl(155,35%,15%)] mb-2 leading-tight text-[28px] sm:text-[36px]">
          {t(tr.title, lang)}
        </h1>
      </div>

      <div
        className="w-full max-w-[85vw] sm:max-w-full aspect-square rounded-2xl overflow-hidden mb-6 sm:mb-10 relative mx-auto"
        style={{
          border: "1.5px solid hsla(42, 65%, 55%, 0.45)",
          boxShadow: "inset 0 0 20px 2px hsla(42, 60%, 50%, 0.12)",
          overflow: "hidden",
        }}
      >
        {weaving ? (
          <div className="w-full h-full flex flex-col items-center justify-center gap-6 bg-[hsl(155,30%,12%)]">
            <div
              className="rounded-full"
              style={{
                width: 90, height: 90,
                background: "radial-gradient(circle, hsla(42,80%,60%,0.9) 0%, hsla(42,70%,50%,0.3) 50%, transparent 70%)",
                animation: "weavingGlow 2s ease-in-out infinite",
              }}
            />
            <p className="text-white font-serif italic text-center" style={{ fontSize: "22px", animation: "weavingTextPulse 2s ease-in-out infinite" }}>
              {t(tr.weaving, lang)}
            </p>
          </div>
        ) : momentbildUrl ? (
          <img
            src={momentbildUrl}
            alt={lang === "de" ? "Stimmungsbild – Spiegel deines Inneren" : "Mood image – Mirror of your inner self"}
            className="w-full h-full object-cover"
            style={{ animation: "momentFadeIn 1.2s ease-out both", imageRendering: "auto" }}
          />
        ) : (
          <div className="w-full h-full" style={placeholderStyle} />
        )}

        {showReward && (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center z-10"
            style={{ animation: rewardExiting ? "rewardSlideOut 0.8s ease-in forwards" : "rewardSlideIn 0.8s ease-out both" }}
          >
            <p className="text-white font-serif font-medium text-center mb-4 drop-shadow-lg" style={{ fontSize: "28px", animation: "rewardTextGlow 1.5s ease-in-out infinite" }}>
              {t(tr.reward, lang)}
            </p>
            <img src={laughingBrain} alt="" className="w-full h-full object-cover absolute inset-0" style={{ animation: "rewardGoldenPulse 2s ease-in-out infinite", zIndex: -1 }} />
          </div>
        )}
      </div>

      {momentbildUrl && buttonsReady && (
        <div className="text-center -mt-4 mb-8 sm:mb-10">
          <p className="font-serif leading-relaxed whitespace-pre-line" style={{ fontSize: "22px", color: "hsl(0, 0%, 100%)", textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}>
            {t(tr.reflective, lang)}
          </p>
        </div>
      )}

      <div className="flex flex-col w-full gap-3">
        {!momentbildUrl && (
          <>
            <p className="text-white/80 font-serif font-bold text-[18px] sm:text-[20px] text-center mb-2">
              {t(tr.subtitle, lang)}
            </p>
            <Button
            onClick={generateImage}
            disabled={loading}
            variant="outline"
            className="w-full gap-2 font-serif font-medium
              bg-[hsl(155,35%,18%)] text-white border-[hsla(42,70%,55%,0.5)]
              hover:bg-[hsl(155,35%,22%)] hover:border-[hsla(42,70%,55%,0.8)]
              disabled:opacity-30 disabled:cursor-not-allowed"
            style={{ height: "54px", borderRadius: "16px", fontSize: "16px" }}
          >
            <span>{t(tr.generate, lang)}</span>
          </Button>
          </>
        )}

        {momentbildUrl && buttonsReady && (
          <>
            <Button
              onClick={handleNext}
              disabled={fadingOut}
              variant="outline"
              className="w-full gap-2 group font-serif font-medium
                bg-[hsl(155,35%,18%)] text-white border-[hsla(42,70%,55%,0.5)]
                hover:bg-[hsl(155,35%,22%)] hover:border-[hsla(42,70%,55%,0.8)]"
              style={{ height: "54px", borderRadius: "16px", fontSize: "16px" }}
            >
              <span>{t(tr.ready, lang)}</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <button
              onClick={generateImage}
              disabled={loading}
              className="w-full text-center font-serif italic py-2 transition-colors"
              style={{ fontSize: "14px", color: "hsla(0, 0%, 100%, 0.45)" }}
            >
              <span className="inline-flex items-center gap-2 hover:text-white/70">
                <RefreshCw className="w-3 h-3" />
                {t(tr.regenerate, lang)}
              </span>
            </button>
          </>
        )}

      </div>
    </div>
  );
};
