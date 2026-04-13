import { useNavigate } from "react-router-dom";
import warImage1 from "@/assets/generated/war-image-1.svg";
import warImage2 from "@/assets/generated/war-image-2.svg";
import warImage3 from "@/assets/generated/war-image-3.svg";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div
      className="relative min-h-[100dvh] overflow-x-hidden overflow-y-auto bg-[radial-gradient(circle_at_top,#364f5b_0%,#15232d_34%,#0a1218_100%)]"
      style={{ overscrollBehavior: "none" }}
    >
      <div className="absolute -left-12 top-20 h-44 w-44 rotate-[-12deg] rounded-[2rem] border border-red-400/20 bg-red-500/8 shadow-[0_0_70px_rgba(239,68,68,0.14)] backdrop-blur-sm" />
      <div className="absolute right-[-4.5rem] top-36 h-40 w-40 rotate-[18deg] rounded-[2rem] border border-orange-300/18 bg-orange-400/8 shadow-[0_0_60px_rgba(251,146,60,0.14)]" />
      <div className="absolute left-[-3rem] top-[34rem] h-36 w-36 rotate-[10deg] rounded-[2rem] border border-rose-300/15 bg-rose-400/8" />
      <div className="absolute right-[-2rem] top-[42rem] h-52 w-32 rotate-[-14deg] rounded-[2rem] border border-amber-200/15 bg-amber-100/8" />

      <div className="absolute left-6 top-24 rotate-[-10deg] text-[0.7rem] font-bold uppercase tracking-[0.26em] text-red-200/60">
        Alarm
      </div>
      <div className="absolute right-8 top-44 rotate-[8deg] text-[0.72rem] font-bold uppercase tracking-[0.3em] text-orange-100/55">
        Eilmeldung
      </div>
      <div className="absolute left-8 top-[37rem] rotate-[7deg] text-[0.66rem] font-bold uppercase tracking-[0.24em] text-rose-100/50">
        Bilderflut
      </div>

      <main className="relative z-10 mx-auto flex min-h-[100dvh] w-full max-w-md flex-col gap-5 px-5 pb-[calc(env(safe-area-inset-bottom)+1.75rem)] pt-6">
        <section className="animate-fade-in pt-3">
          <p className="inline-flex rounded-full border border-white/14 bg-white/8 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#f0dca4] backdrop-blur-sm">
            RESILIENZTRAINING FÜR ANFÄNGER
          </p>
          <h1 className="mt-5 max-w-[12ch] text-[clamp(2.45rem,12vw,4.35rem)] font-semibold leading-[0.9] text-[#fff8ea]">
            <span className="block">Bei dir</span>
            <span className="block">bleiben.</span>
            <span className="mt-2 block text-[#f2d486]">Kriegsbilder.</span>
            <span className="block text-[#fff8ea]">Resilienztraining.</span>
          </h1>
          <p className="mt-4 max-w-[29ch] text-[0.98rem] leading-6 text-[#dbe3e7]">
            Kriegsbilder wirken. Diese App hilft dir, ihre innere Wirkung bewusst wahrzunehmen, Abstand zu finden und handlungsfaehig zu bleiben.
          </p>
        </section>

        <section className="animate-fade-in-slow relative overflow-hidden rounded-[2rem] border border-white/12 bg-[linear-gradient(180deg,rgba(255,255,255,0.1),rgba(255,255,255,0.04))] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.26)] backdrop-blur-xl">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[18rem] w-[18rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(245,224,164,0.22)_0%,rgba(197,228,220,0.16)_34%,rgba(255,255,255,0.05)_56%,transparent_72%)] blur-sm animate-breathe" />
          <div className="relative flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f0dca4]">Innere Schutzbewegung</p>
              <p className="mt-2 text-[2rem] font-medium leading-[1.02] text-white">
                Wahrnehmen.
                <span className="block">Filtern.</span>
                <span className="block">Bei dir bleiben.</span>
              </p>
            </div>
            <div className="rounded-2xl border border-white/14 bg-white/6 px-3 py-3 text-right backdrop-blur-sm">
              <p className="text-[0.62rem] uppercase tracking-[0.24em] text-[#f0d896]">Haltung</p>
              <p className="mt-2 text-sm font-semibold leading-5 text-white">Klar sehen</p>
              <p className="text-sm font-semibold leading-5 text-white">Nicht kippen</p>
            </div>
          </div>

          <div className="relative mt-6 overflow-hidden rounded-[1.75rem] border border-white/12 bg-[#091319]/70 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(242,212,134,0.14),transparent_18%),linear-gradient(135deg,rgba(188,75,58,0.14),transparent_42%),linear-gradient(225deg,rgba(228,165,76,0.1),transparent_38%)]" />
            <div className="relative grid grid-cols-[0.82fr_1.08fr_0.82fr] items-center gap-3">
              <img
                src={warImage1}
                alt="Gedimmtes Kriegsbild mit Schlagzeilen und Stadtsilhouette"
                className="h-36 w-full rounded-[1.2rem] border border-white/12 object-cover shadow-[0_16px_34px_rgba(0,0,0,0.34)]"
              />
              <img
                src={warImage2}
                alt="Gedimmtes Kriegsbild mit Schutzrahmen und innerem Filter"
                className="h-44 w-full rounded-[1.35rem] border border-white/14 object-cover shadow-[0_18px_38px_rgba(0,0,0,0.38)]"
              />
              <img
                src={warImage3}
                alt="Gedimmtes Kriegsbild mit Lichtzentrum und Distanzmotiv"
                className="h-36 w-full rounded-[1.2rem] border border-white/12 object-cover shadow-[0_16px_34px_rgba(0,0,0,0.34)]"
              />
            </div>
            <p className="relative mt-3 max-w-[29ch] text-sm leading-5 text-[#d7e0e4]">
              Drei Bildmotive fuer Kriegsbilder: bewusst gedimmt, gerahmt und auf innere Distanz statt Schock gesetzt.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="rounded-[1.45rem] bg-[#f6ecda]/92 px-3 py-4 text-[#17362e]">
              <p className="text-xs uppercase tracking-[0.18em] text-[#7b7156]">1</p>
              <p className="mt-2 text-sm font-semibold leading-5">Wahrnehmen</p>
            </div>
            <div className="rounded-[1.45rem] bg-[#dbe8e5]/92 px-3 py-4 text-[#17362e]">
              <p className="text-xs uppercase tracking-[0.18em] text-[#55706a]">2</p>
              <p className="mt-2 text-sm font-semibold leading-5">Grenzen setzen</p>
            </div>
            <div className="rounded-[1.45rem] bg-[#ead8cf]/92 px-3 py-4 text-[#17362e]">
              <p className="text-xs uppercase tracking-[0.18em] text-[#82655a]">3</p>
              <p className="mt-2 text-sm font-semibold leading-5">Selbst fuehren</p>
            </div>
          </div>
        </section>

        <section className="mt-5 space-y-3">
          <div className="rounded-[1.6rem] border border-white/10 bg-black/18 p-4 backdrop-blur-sm">
            <p className="text-sm font-semibold text-white">Worum es geht</p>
            <p className="mt-2 text-sm leading-6 text-[#d9e0e3]">
              Nicht verdraengen. Nicht abstumpfen. Sondern Mitgefuehl behalten und trotzdem innerlich stabil bleiben.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-[1.4rem] border border-white/10 bg-black/18 p-4 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.18em] text-[#f0d896]">Haltung</p>
              <p className="mt-2 text-sm leading-5 text-white">Nicht wegsehen. Aber auch nicht alles ungefiltert hineinlassen.</p>
            </div>
            <div className="rounded-[1.4rem] border border-white/10 bg-black/18 p-4 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.18em] text-[#c7e4dc]">Wirkung</p>
              <p className="mt-2 text-sm leading-5 text-white">Vom Sog der Bilder zu bewusster innerer Distanz.</p>
            </div>
          </div>
        </section>

        <section className="mt-auto pt-3">
          <button
            onClick={() => navigate("/welcome")}
            className="w-full rounded-[1.7rem] bg-[linear-gradient(135deg,#f1d388_0%,#dcc389_46%,#c6e1da_100%)] px-5 py-4 text-[1.05rem] font-semibold tracking-[0.02em] text-[#142f2a] shadow-[0_18px_44px_rgba(4,12,17,0.38)] transition-transform active:scale-[0.985]"
          >
            Training starten
          </button>
          <p className="mt-3 text-center text-sm leading-5 text-[#d6dfe2]">
            Ein klarer Einstieg in innere Stabilitaet unter Druck.
          </p>
        </section>
      </main>
    </div>
  );
};

export default Home;
