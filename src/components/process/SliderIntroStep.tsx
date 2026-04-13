import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations, t } from "@/lib/i18n/translations";
import laughingBrain from "@/assets/laughing-brain.jpg";

interface Props {
  onNext: () => void;
}

export const SliderIntroStep = ({ onNext }: Props) => {
  const { lang } = useLanguage();
  const tr = translations.sliderIntro;

  const points = [
    { emoji: "🎚️", text: t(tr.point1, lang) },
    { emoji: "🎨", text: t(tr.point2, lang) },
    { emoji: "🧠", text: t(tr.point3, lang) },
  ];

  return (
    <div className="flex flex-col items-center w-full max-w-lg md:max-w-xl mx-auto relative">
      <div className="flex flex-col items-center px-4 sm:px-6 pt-4 pb-8 w-full relative z-10">
        <div
          className="flex flex-col items-center px-5 sm:px-6 py-4 sm:py-5 rounded-2xl mb-4 w-full"
          style={{
            background: "hsla(120, 15%, 15%, 0.6)",
            backdropFilter: "blur(16px)",
            border: "1px solid hsla(42, 50%, 60%, 0.15)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          }}
        >
          <div className="relative w-full mb-1">
            <img
              src={laughingBrain}
              alt=""
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[180px] sm:w-[220px] h-[180px] sm:h-[220px] object-cover rounded-full opacity-50 pointer-events-none"
              aria-hidden="true"
            />
            <h1
              className="font-serif text-[26px] sm:text-[30px] md:text-[34px] leading-tight font-semibold text-center relative z-10 whitespace-pre-line"
              style={{
                color: "hsl(40, 33%, 96%)",
                textShadow: "0 2px 10px rgba(0,0,0,0.5)",
              }}
            >
              {t(tr.title, lang)}
            </h1>
          </div>

          <p
            className="font-serif text-sm sm:text-base text-center leading-relaxed max-w-sm font-bold relative z-10"
            style={{
              color: "hsla(40, 33%, 96%, 0.9)",
              textShadow: "0 1px 6px rgba(0,0,0,0.4)",
            }}
          >
            {t(tr.subtitle, lang)}
          </p>
        </div>

        <div className="flex flex-col gap-3 w-full mb-5">
          {points.map((point, i) => (
            <div
              key={i}
              className="flex items-start gap-3 sm:gap-4 rounded-2xl px-4 sm:px-5 py-3"
              style={{
                background: "hsla(120, 15%, 20%, 0.55)",
                backdropFilter: "blur(16px)",
                border: "1px solid hsla(42, 50%, 60%, 0.2)",
                boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
              }}
            >
              <span className="text-2xl flex-shrink-0 mt-0.5">{point.emoji}</span>
              <p
                className="font-sans text-sm sm:text-[15px] leading-relaxed"
                style={{
                  color: "hsl(40, 33%, 96%)",
                  textShadow: "0 1px 4px rgba(0,0,0,0.5)",
                }}
              >
                {point.text}
              </p>
            </div>
          ))}
        </div>

        <div
          className="rounded-2xl px-5 sm:px-6 py-4 mb-5 w-full"
          style={{
            background: "hsla(120, 15%, 15%, 0.6)",
            backdropFilter: "blur(16px)",
            border: "1px solid hsla(42, 50%, 60%, 0.15)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
          }}
        >
          <h2
            className="font-serif text-base sm:text-lg font-semibold text-center mb-2"
            style={{
              color: "hsla(42, 65%, 72%, 1)",
              textShadow: "0 1px 8px rgba(0,0,0,0.4)",
            }}
          >
            {t(tr.howTitle, lang)}
          </h2>
          <p
            className="font-serif text-sm sm:text-[15px] text-center leading-relaxed italic"
            style={{
              color: "hsla(40, 33%, 96%, 0.9)",
              textShadow: "0 1px 6px rgba(0,0,0,0.4)",
            }}
          >
            {t(tr.howText, lang)}
          </p>
        </div>

        <div
          className="flex items-start gap-3 sm:gap-4 rounded-2xl px-4 sm:px-5 py-3 mb-5 w-full"
          style={{
            background: "hsla(120, 15%, 20%, 0.55)",
            backdropFilter: "blur(16px)",
            border: "1px solid hsla(42, 50%, 60%, 0.2)",
            boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
          }}
        >
          <span className="text-2xl flex-shrink-0 mt-0.5">⚙️</span>
          <p
            className="font-sans text-sm sm:text-[15px] leading-relaxed"
            style={{
              color: "hsl(40, 33%, 96%)",
              textShadow: "0 1px 4px rgba(0,0,0,0.5)",
            }}
          >
            {t(tr.millText, lang)}
          </p>
        </div>

        <button
          onClick={onNext}
          className="w-[85%] sm:w-full max-w-[400px] flex items-center justify-center gap-2 py-4 rounded-full font-serif text-base sm:text-lg tracking-wide transition-all duration-200 active:scale-95 group"
          style={{
            background: "linear-gradient(135deg, hsl(42, 65%, 55%), hsl(42, 70%, 65%))",
            border: "1px solid hsla(42, 65%, 75%, 0.6)",
            color: "hsl(220, 10%, 15%)",
            boxShadow:
              "0 4px 20px rgba(180, 140, 50, 0.4), inset 0 1px 0 hsla(42, 80%, 85%, 0.4)",
          }}
        >
          {t(tr.cta, lang)}
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};
