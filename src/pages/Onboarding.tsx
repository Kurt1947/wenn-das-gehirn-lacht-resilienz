import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import introBg from "@/assets/intro-bg.jpg";
import introBgMobile from "@/assets/intro-bg-mobile.jpg";

const options = [
  "Zu viel Kopfkino?",
  "Wieder Gedankenkarussell?",
  "Nervt dich, dass du schnell unsicher wirst?",
  "Willst du stabil bleiben, auch wenn’s stressig wird?",
  "Weniger Drama im Kopf, mehr klar kommen?",
  "Nicht mehr so schnell aus der Bahn fliegen?",
  "Bock auf mehr Ruhe im Kopf?",
  "Mehr Fokus, wenn’s drauf ankommt?",
  "Nicht perfekt sein, sondern klarer werden?",
  "Schnell resetten, statt stundenlang hängen?",
];

const Onboarding = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<number[]>([]);

  const selectedSet = useMemo(() => new Set(selected), [selected]);

  const toggle = (index: number) => {
    setSelected((prev) => (prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]));
  };

  const handleNext = () => {
    if (selected.length === 0) return;
    sessionStorage.setItem("teen_selected_points", JSON.stringify(selected));
    navigate("/process");
  };

  return (
    <div className="relative min-h-[100dvh] overflow-hidden" style={{ overscrollBehavior: "none" }}>
      <picture className="fixed inset-0">
        <source media="(max-width: 768px)" srcSet={introBgMobile} />
        <img src={introBg} alt="Comic Hintergrund" className="w-full h-full object-cover" />
      </picture>

      <div className="fixed inset-0 bg-gradient-to-b from-black/50 via-black/40 to-black/70" />

      <main className="relative z-10 min-h-[100dvh] px-3 py-5 flex flex-col items-center gap-4">
        <section className="w-full max-w-md text-center">
          <p className="inline-block px-4 py-1 rounded-full text-[clamp(2rem,11vw,3.1rem)] leading-none font-black tracking-wide text-yellow-200 bg-black/50 border-2 border-cyan-300/80 shadow-[0_0_24px_rgba(34,211,238,0.45)]">
            KENNST DU DAS?
          </p>
        </section>

        <section className="w-full max-w-md grid grid-cols-2 gap-2.5">
          {options.map((option, idx) => {
            const active = selectedSet.has(idx);
            return (
              <button
                key={option}
                type="button"
                onClick={() => toggle(idx)}
                className={`text-left rounded-xl border-2 px-2.5 py-2.5 min-h-[84px] transition-all active:scale-[0.98] ${
                  active
                    ? "border-yellow-300 bg-fuchsia-700/70 shadow-[0_0_18px_rgba(250,204,21,0.55)]"
                    : "border-cyan-300/80 bg-black/60 shadow-[0_0_10px_rgba(34,211,238,0.2)]"
                }`}
              >
                <span className="block text-yellow-300 font-black text-lg leading-none">{idx + 1}.</span>
                <span className="block text-white font-black leading-tight text-[clamp(0.94rem,3.2vw,1.08rem)] mt-1">{option}</span>
              </button>
            );
          })}
        </section>

        <p className="w-full max-w-md text-center rounded-xl border-2 border-cyan-300/80 bg-black/55 px-3 py-2 text-[clamp(1rem,4.3vw,1.3rem)] font-black text-yellow-200">
          Wähle mindestens 1 Punkt oder mehr!
        </p>

        <section className="w-full max-w-md pb-2 mt-auto">
          <button
            onClick={handleNext}
            disabled={selected.length === 0}
            className="w-full rounded-[1.35rem] py-3.5 px-5 text-[clamp(1.35rem,6.5vw,1.9rem)] font-black tracking-wide text-white border-2 border-black/40 bg-gradient-to-r from-red-600 via-red-500 to-orange-500 disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_10px_25px_rgba(0,0,0,0.45)] active:scale-[0.98] transition-transform"
          >
            Weiter geht’s
          </button>
        </section>
      </main>
    </div>
  );
};

export default Onboarding;
