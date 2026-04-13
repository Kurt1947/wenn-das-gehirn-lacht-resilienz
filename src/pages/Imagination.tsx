import { useNavigate } from "react-router-dom";
import introBg from "@/assets/intro-bg.jpg";
import introBgMobile from "@/assets/intro-bg-mobile.jpg";

const points = [
  "Check dich in 5 Slidern.",
  "Mach aus Gefühl ein Bild.",
  "Müll raus. Fokus rein.",
];

const Imagination = () => {
  const navigate = useNavigate();

  return (
    <div className="relative min-h-[100dvh] overflow-hidden" style={{ overscrollBehavior: "none" }}>
      <picture className="fixed inset-0">
        <source media="(max-width: 768px)" srcSet={introBgMobile} />
        <img src={introBg} alt="Comic Hintergrund" className="w-full h-full object-cover" />
      </picture>

      <div className="fixed inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/70" />

      <main className="relative z-10 min-h-[100dvh] px-5 py-8 flex flex-col items-center justify-between">
        <section className="w-full max-w-md text-center mt-2">
          <p className="inline-block px-4 py-1 rounded-full text-[clamp(2rem,11vw,3.4rem)] leading-none font-black tracking-wide text-yellow-200 bg-black/45 border-2 border-cyan-300/80 shadow-[0_0_24px_rgba(34,211,238,0.45)]">
            ECHT JETZT?
          </p>

          <h1 className="mt-4 text-[clamp(1.8rem,9vw,3rem)] leading-[1.08] font-black text-white drop-shadow-[0_3px_0_rgba(0,0,0,0.75)]">
            Wenn dein Kopf überdreht:
            <span className="block">Hier kriegst du deinen <span className="text-yellow-300">Reset</span>.</span>
          </h1>

          <div className="mt-5 space-y-3">
            {points.map((point, idx) => (
              <p
                key={point}
                className="rounded-2xl border-2 border-cyan-300/85 bg-black/55 px-4 py-3 text-[clamp(1.15rem,5.4vw,1.6rem)] leading-tight font-black text-yellow-100 shadow-[0_0_18px_rgba(34,211,238,0.35)]"
                style={{ transform: idx % 2 === 0 ? "rotate(-0.6deg)" : "rotate(0.6deg)" }}
              >
                {point}
              </p>
            ))}
          </div>
        </section>

        <section className="w-full max-w-md mb-4">
          <button
            onClick={() => navigate("/onboarding")}
            className="w-full rounded-[1.7rem] py-4 px-5 text-[clamp(1.4rem,7vw,2rem)] font-black tracking-wide text-yellow-200 border-2 border-cyan-300/90 bg-gradient-to-r from-fuchsia-600 via-pink-500 to-orange-500 shadow-[0_0_28px_rgba(34,211,238,0.6)] active:scale-[0.98] transition-transform"
          >
            Okay, zeig mal
          </button>
        </section>
      </main>
    </div>
  );
};

export default Imagination;
