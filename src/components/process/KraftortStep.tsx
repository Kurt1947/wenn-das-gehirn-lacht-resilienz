import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Download, Printer } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import type { SliderValues } from "@/pages/Process";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations, t } from "@/lib/i18n/translations";

interface Props {
  sliderValues: SliderValues;
  freitext: string;
  momentbildPath: string | null;
  onFinish: () => void;
}

const dustParticles = Array.from({ length: 40 }, (_, i) => ({
  id: i, left: Math.random() * 100, top: 40 + Math.random() * 50,
  size: 2 + Math.random() * 4, delay: Math.random() * 2, duration: 2 + Math.random() * 3,
  opacity: 0.3 + Math.random() * 0.6, hue: 38 + Math.random() * 12, lightness: 50 + Math.random() * 20,
}));

const rewardParticles = Array.from({ length: 24 }, (_, i) => ({
  id: i, left: 20 + Math.random() * 60, size: 3 + Math.random() * 5,
  delay: Math.random() * 1.5, duration: 2 + Math.random() * 2,
  hue: 38 + Math.random() * 15, lightness: 55 + Math.random() * 20,
}));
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
  payload: {
    sliderValues: SliderValues;
    freitext: string;
    type: "kraftort";
    momentbildPath: string | null;
    imageQuality: "low" | "medium" | "high";
  },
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

const handleDownload = async (url: string | null) => {
  if (!url) return;
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = "kraftbild.png";
    link.click();
    URL.revokeObjectURL(link.href);
  } catch {
    window.open(url, "_blank");
  }
};

const handlePrint = (url: string | null, title: string) => {
  if (!url) return;
  const w = window.open("", "_blank");
  if (w) {
    w.document.write(`<html><head><title>${title}</title><style>body{margin:0;display:flex;align-items:center;justify-content:center;min-height:100vh;background:#000}img{max-width:100%;max-height:100vh;object-fit:contain}</style></head><body><img src="${url}" onload="window.print();window.close()" /></body></html>`);
    w.document.close();
  }
};

export const KraftortStep = ({ sliderValues, freitext, momentbildPath, onFinish }: Props) => {
  const [entered, setEntered] = useState(false);
  const [kraftbildUrl, setKraftbildUrl] = useState<string | null>(null);
  const [kraftbildPath, setKraftbildPath] = useState<string | null>(null);
  const [landscapeType, setLandscapeType] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [imageReady, setImageReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [rewardActive, setRewardActive] = useState(false);
  const { toast } = useToast();
  const { lang } = useLanguage();
  const tr = translations.kraftort;
  const errorTitle = t(tr.errorTitle, lang);
  const errorDesc = t(tr.errorDesc, lang);
  const saveError = t(tr.saveError, lang);

  const affirmation = t(tr.affirmation, lang);

  const generateKraftbild = useCallback(async () => {
    setGenerating(true);
    try {
      await ensureValidSession();

      let { data, error } = await withTimeout(
        invokeGenerateImage({ sliderValues, freitext, type: "kraftort", momentbildPath, imageQuality: configuredImageQuality }),
        IMAGE_REQUEST_TIMEOUT_MS,
        "Die Bildgenerierung dauert zu lange. Bitte erneut versuchen.",
      );

      if (error && isUnauthorizedError(error)) {
        await ensureValidSession();

        const retryResult = await withTimeout(
          invokeGenerateImage({ sliderValues, freitext, type: "kraftort", momentbildPath, imageQuality: configuredImageQuality }),
          IMAGE_REQUEST_TIMEOUT_MS,
          "Die Bildgenerierung dauert zu lange. Bitte erneut versuchen.",
        );
        data = retryResult.data;
        error = retryResult.error;
      }

      if (error) throw error;
      if (!data?.imageUrl) throw new Error(lang === "de" ? "Kein Bild erhalten" : "No image received");
      setKraftbildUrl(data.imageUrl);
      if (data.imagePath) setKraftbildPath(data.imagePath);
      if (data.landscapeType) setLandscapeType(data.landscapeType);
      setTimeout(() => {
        setImageReady(true);
        setRewardActive(true);
        setTimeout(() => setRewardActive(false), 3000);
      }, 500);
    } catch (e: unknown) {
      toast({
        title: errorTitle,
        description: await normalizeImageGenerationError(e, errorDesc),
        variant: "destructive",
      });
    } finally {
      setGenerating(false);
    }
  }, [sliderValues, freitext, momentbildPath, toast, errorTitle, errorDesc, lang]);

  useEffect(() => {
    const t1 = setTimeout(() => setEntered(true), 300);
    generateKraftbild();
    return () => clearTimeout(t1);
  }, [generateKraftbild]);

  const saveToGallery = async () => {
    setSaving(true);
    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();
      if (userError || !user) throw new Error(lang === "de" ? "Nicht angemeldet" : "Not authenticated");

      const { error } = await supabase.from("sessions").insert({
        user_id: user.id,
        slider_values: sliderValues,
        freitext: freitext || null,
        momentbild_url: momentbildPath,
        kraftort_url: kraftbildPath,
        affirmation,
        landscape_type: landscapeType,
      });
      if (error) throw error;
      toast({ title: t(tr.saveSuccess, lang) });
      onFinish();
    } catch (e: unknown) {
      toast({
        title: saveError,
        description: e instanceof Error ? e.message : saveError,
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-col items-center w-full max-w-lg md:max-w-xl mx-auto px-4 sm:px-5 pb-safe relative overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none -z-10" style={{ background: "linear-gradient(to top, hsl(155, 35%, 15%) 0%, hsl(155, 30%, 18%) 40%, hsl(42, 50%, 35%) 75%, hsl(42, 65%, 50%) 100%)" }} />

      <div className="text-center mb-4 sm:mb-6 animate-fade-in">
        <h1 className="font-serif font-light text-white mb-2 leading-tight text-[26px] sm:text-[32px] md:text-[36px]">
          {t(tr.title, lang)}
        </h1>
        <p className="text-white/60 font-serif text-sm sm:text-base">
          {t(tr.subtitle, lang)}
        </p>
      </div>

      <div className="relative w-full" style={{ minHeight: "min(70vw, 380px)" }}>
        {dustParticles.map((p) => (
          <div key={p.id} className="absolute rounded-full" style={{
            left: `${p.left}%`, top: `${p.top}%`, width: p.size, height: p.size,
            background: `hsla(${p.hue}, 70%, ${p.lightness}%, ${entered ? p.opacity : 0})`,
            boxShadow: entered ? `0 0 ${p.size * 2}px hsla(${p.hue}, 80%, 60%, 0.4)` : "none",
            transition: `opacity ${p.duration}s ease-out ${p.delay}s, box-shadow ${p.duration}s ease-out ${p.delay}s`,
            animation: entered ? `dustFloat ${p.duration}s ease-in-out ${p.delay}s infinite` : "none",
          }} />
        ))}

        <div className="absolute inset-0 flex items-center justify-center">
          {generating ? (
            <div className="flex flex-col items-center gap-6" style={{ animation: "weavingGlowPulse 2s ease-in-out infinite" }}>
              <div className="rounded-full" style={{ width: 90, height: 90, background: "radial-gradient(circle, hsla(42,80%,60%,0.9) 0%, hsla(42,70%,50%,0.3) 50%, transparent 70%)", animation: "weavingGlow 2s ease-in-out infinite" }} />
              <p className="text-white font-serif italic text-center text-lg sm:text-xl" style={{ animation: "weavingTextPulse 2s ease-in-out infinite" }}>
                {t(tr.generating, lang)}
              </p>
            </div>
          ) : kraftbildUrl ? (
            <div className="relative">
              <div className="absolute inset-0 rounded-2xl" style={{ boxShadow: rewardActive ? "0 0 50px 15px hsla(42, 80%, 55%, 0.5), 0 0 100px 30px hsla(42, 70%, 50%, 0.25)" : "none", transition: "box-shadow 1.5s ease-out" }} />
              <div className="rounded-2xl overflow-hidden" style={{
                width: "min(80vw, 380px)", height: "min(80vw, 380px)",
                border: "2px solid hsla(42, 65%, 55%, 0.5)",
                boxShadow: "0 0 30px 6px hsla(42, 70%, 50%, 0.3), 0 0 60px 12px hsla(42, 60%, 45%, 0.15), 0 0 90px 20px hsla(42, 55%, 40%, 0.08)",
                opacity: imageReady ? 1 : 0, transform: imageReady ? "scale(1)" : "scale(0.7)",
                transition: "opacity 1.5s ease-out, transform 1.5s ease-out",
                animation: rewardActive ? "rewardPulse 1.5s ease-in-out 2" : "none",
              }}>
                <img src={kraftbildUrl} alt={lang === "de" ? "Dein Kraftbild" : "Your power image"} className="w-full h-full object-cover" style={{ imageRendering: "auto" }} />
              </div>
              {rewardActive && rewardParticles.map((p) => (
                <div key={p.id} className="absolute rounded-full" style={{
                  left: `${p.left}%`, bottom: "10%", width: p.size, height: p.size,
                  background: `hsla(${p.hue}, 80%, ${p.lightness}%, 0.9)`,
                  boxShadow: `0 0 ${p.size * 2}px hsla(${p.hue}, 80%, 60%, 0.5)`,
                  animation: `rewardRise ${p.duration}s ease-out ${p.delay}s forwards`,
                }} />
              ))}
            </div>
          ) : null}
        </div>
      </div>

      <div className="text-center mt-4 mb-2 px-4" style={{ opacity: imageReady ? 1 : 0, transform: imageReady ? "translateY(0)" : "translateY(8px)", transition: "opacity 1.5s ease-out, transform 1.5s ease-out" }}>
        <p className="font-serif italic font-semibold text-xl sm:text-[22px]" style={{ lineHeight: "1.5", color: "hsla(42, 85%, 58%, 1)", textShadow: "0 1px 6px hsla(42, 80%, 40%, 0.5), 0 0 20px hsla(42, 70%, 50%, 0.25)" }}>
          „{affirmation}"
        </p>
      </div>

      <div className="flex gap-3 w-full mb-4" style={{ opacity: imageReady ? 1 : 0, transform: imageReady ? "translateY(0)" : "translateY(12px)", transition: "opacity 0.8s ease-out 0.8s, transform 0.8s ease-out 0.8s" }}>
        <Button onClick={() => handleDownload(kraftbildUrl)} variant="outline"
          className="flex-1 gap-2 font-serif font-medium bg-[hsl(155,35%,18%)] text-white border-[hsla(42,70%,55%,0.5)] hover:bg-[hsl(155,35%,22%)] hover:border-[hsla(42,70%,55%,0.8)]"
          style={{ height: "50px", borderRadius: "16px", fontSize: "14px" }}>
          <Download className="w-4 h-4" />
          <span>{t(tr.download, lang)}</span>
        </Button>
        <Button onClick={() => handlePrint(kraftbildUrl, t(tr.printTitle, lang))} variant="outline"
          className="flex-1 gap-2 font-serif font-medium bg-[hsl(155,35%,18%)] text-white border-[hsla(42,70%,55%,0.5)] hover:bg-[hsl(155,35%,22%)] hover:border-[hsla(42,70%,55%,0.8)]"
          style={{ height: "50px", borderRadius: "16px", fontSize: "14px" }}>
          <Printer className="w-4 h-4" />
          <span>{t(tr.print, lang)}</span>
        </Button>
      </div>

      <p className="text-white/50 italic font-serif text-center mb-6 text-sm sm:text-base" style={{ opacity: imageReady ? 1 : 0, transition: "opacity 1s ease-out 1s" }}>
        {t(tr.breathing, lang)}
      </p>

      <div className="w-full" style={{ opacity: imageReady ? 1 : 0, transform: imageReady ? "translateY(0)" : "translateY(12px)", transition: "opacity 0.8s ease-out 1.2s, transform 0.8s ease-out 1.2s" }}>
        <Button onClick={saveToGallery} disabled={saving} variant="outline"
          className="w-full gap-2 group font-serif font-medium bg-[hsl(155,35%,18%)] text-white border-[hsla(42,70%,55%,0.5)] hover:bg-[hsl(155,35%,22%)] hover:border-[hsla(42,70%,55%,0.8)]"
          style={{ height: "54px", borderRadius: "16px", fontSize: "16px" }}>
          {saving ? t(tr.saving, lang) : t(tr.save, lang)}
        </Button>
      </div>

      <style>{`
        @keyframes dustFloat { 0%, 100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-8px) scale(1.2); } }
        @keyframes weavingGlow { 0%, 100% { transform: scale(1); opacity: 0.7; } 50% { transform: scale(1.3); opacity: 1; } }
        @keyframes weavingTextPulse { 0%, 100% { opacity: 0.6; } 50% { opacity: 1; } }
        @keyframes rewardPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.03); } }
        @keyframes rewardRise { 0% { transform: translateY(0) scale(1); opacity: 0.9; } 60% { opacity: 0.6; } 100% { transform: translateY(-120px) scale(0.3); opacity: 0; } }
      `}</style>
    </div>
  );
};
