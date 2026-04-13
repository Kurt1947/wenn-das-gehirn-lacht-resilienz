import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations, t } from "@/lib/i18n/translations";

interface Props {
  momentbildUrl: string | null;
  onNext: () => void;
}

export const MuehlenIntroStep = ({ momentbildUrl, onNext }: Props) => {
  const { lang } = useLanguage();
  const tr = translations.muehlenIntro;

  return (
    <div className="flex flex-col items-center text-center pt-[2cm] gap-6 animate-fade-in">
      {/* Show the generated momentbild as context */}
      {momentbildUrl && (
        <div className="w-40 h-40 rounded-2xl overflow-hidden shadow-lg border border-white/10">
          <img
            src={momentbildUrl}
            alt="Dein Stimmungsbild"
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <h2
        className="font-serif text-[24px] sm:text-[28px] leading-tight font-semibold"
        style={{ color: "hsl(40, 33%, 96%)", textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}
      >
        {t(tr.title, lang)}
      </h2>

      <p
        className="font-serif text-[16px] sm:text-[17px] leading-relaxed max-w-md whitespace-pre-line"
        style={{ color: "hsla(40, 33%, 96%, 0.85)", textShadow: "0 1px 6px rgba(0,0,0,0.3)" }}
      >
        {t(tr.description, lang)}
      </p>

      <p
        className="font-serif font-bold text-[18px] sm:text-[20px] italic max-w-sm"
        style={{ color: "hsla(42, 65%, 72%, 0.85)", textShadow: "0 1px 6px rgba(0,0,0,0.3)" }}
      >
        {t(tr.hint, lang)}
      </p>

      <Button
        onClick={onNext}
        className="mt-4 w-full max-w-[320px] py-4 rounded-full font-serif text-[16px] tracking-wide group"
        style={{
          background: "linear-gradient(135deg, hsl(42, 65%, 55%), hsl(42, 70%, 65%))",
          border: "1px solid hsla(42, 65%, 75%, 0.6)",
          color: "hsl(220, 10%, 15%)",
          boxShadow: "0 4px 20px rgba(180, 140, 50, 0.4), inset 0 1px 0 hsla(42, 80%, 85%, 0.4)",
        }}
      >
        {t(tr.cta, lang)}
        <ArrowRight className="w-5 h-5 ml-1 transition-transform group-hover:translate-x-1" />
      </Button>
    </div>
  );
};
