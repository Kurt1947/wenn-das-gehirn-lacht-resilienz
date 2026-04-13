import { Slider } from "@/components/ui/slider";
import { ArrowRight } from "lucide-react";
import type { SliderValues } from "@/pages/Process";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations, t } from "@/lib/i18n/translations";

interface Props {
  values: SliderValues;
  onChange: (v: SliderValues) => void;
  freitext: string;
  onFreitextChange: (v: string) => void;
  onNext: () => void;
}

const poleKeys: (keyof SliderValues)[] = [
  "enge_weite", "naehe_distanz", "druck_freiheit", "starre_bewegung", "dunkel_licht",
];

const poleColors: Partial<Record<keyof SliderValues, { left: string; right: string }>> = {};

const poleGradients: Partial<Record<keyof SliderValues, string>> = {
  enge_weite: "linear-gradient(to right, hsl(80, 45%, 48%), hsl(35, 50%, 50%), hsl(0, 40%, 45%))",
  naehe_distanz: "linear-gradient(to right, hsl(80, 45%, 48%), hsl(35, 50%, 50%), hsl(0, 40%, 45%))",
};

function labelGlow(value: number, side: "left" | "right", color?: string): React.CSSProperties {
  const proximity = side === "left" ? 1 - value / 100 : value / 100;
  const glow = Math.max(0, proximity - 0.4) / 0.6;
  return {
    color: color ?? "white",
    textShadow: `0 2px 6px rgba(0,0,0,0.6)${glow > 0.05 ? `, 0 0 ${6 + glow * 14}px hsla(42, 75%, 55%, ${glow * 0.5})` : ""}`,
    opacity: 0.7 + glow * 0.3,
    transition: "text-shadow 0.3s ease-out, opacity 0.3s ease-out, color 0.3s ease-out",
  };
}

export const BefindlichkeitStep = ({ values, onChange, onNext }: Props) => {
  const { lang } = useLanguage();
  const tr = translations.befindlichkeit;

  return (
    <div className="flex flex-col w-full max-w-lg md:max-w-xl mx-auto relative overflow-x-hidden">
      <div className="relative z-10 px-4 sm:px-5 pb-2">
        <h2
          className="text-center font-serif font-bold text-[30px] sm:text-[36px] md:text-[42px] leading-tight tracking-wide mb-4 whitespace-pre-line"
          style={{
            color: "hsl(155, 35%, 25%)",
            textShadow: "0 1px 4px rgba(255,255,255,0.3)",
          }}
        >
          {t(tr.pageTitle, lang)}
        </h2>
        <div className="flex flex-col gap-6 sm:gap-8">
          {poleKeys.map((key) => {
            const poles = tr.poles[key];
            return (
              <div
                key={key}
                className="rounded-xl px-4 py-2 sm:px-5 sm:py-3"
                style={{
                  background: "hsla(120, 15%, 18%, 0.55)",
                  backdropFilter: "blur(16px)",
                  WebkitBackdropFilter: "blur(16px)",
                  border: "1px solid hsla(42, 50%, 60%, 0.15)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.25)",
                }}
              >
                <div className="flex justify-between font-serif text-white mb-1 text-sm sm:text-base md:text-lg">
                  <span style={labelGlow(values[key], "left", poleColors[key]?.left)}>{t(poles.left, lang)}</span>
                  <span style={labelGlow(values[key], "right", poleColors[key]?.right)}>{t(poles.right, lang)}</span>
                </div>
                <div className="flex items-center min-h-[32px] sm:min-h-[40px]">
                  <Slider
                    value={[values[key]]}
                    onValueChange={([v]) => onChange({ ...values, [key]: v })}
                    max={100}
                    step={1}
                    haptic
                    glowing
                    trackGradient={poleGradients[key]}
                    className="w-full"
                  />
                </div>
              </div>
            );
          })}
        </div>

        <button
          onClick={onNext}
          className="w-[85%] sm:w-full mx-auto flex items-center justify-center gap-2 py-3 rounded-full font-serif text-base tracking-wide transition-all duration-200 active:scale-95 group mt-8 sm:mt-10 mb-1"
          style={{
            background: "linear-gradient(135deg, hsl(42, 65%, 55%), hsl(42, 70%, 65%))",
            border: "1px solid hsla(42, 65%, 75%, 0.6)",
            color: "hsl(220, 10%, 15%)",
            boxShadow:
              "0 4px 20px rgba(180, 140, 50, 0.4), inset 0 1px 0 hsla(42, 80%, 85%, 0.4)",
          }}
        >
          <span>{t(tr.cta, lang)}</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};
