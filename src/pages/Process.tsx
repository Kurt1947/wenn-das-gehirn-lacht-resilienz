import { useEffect, useRef, useState } from "react";
import brainMeadow from "@/assets/brain-meadow.jpg";
import brainMeadowMobile from "@/assets/brain-meadow-mobile.jpg";
import { useNavigate } from "react-router-dom";
import { SliderIntroStep } from "@/components/process/SliderIntroStep";
import { BefindlichkeitStep } from "@/components/process/BefindlichkeitStep";
import { MomentbildStep } from "@/components/process/MomentbildStep";
import { MuehlenIntroStep } from "@/components/process/MuehlenIntroStep";
import { MuehlenStep } from "@/components/process/MuehlenStep";
import { KraftortStep } from "@/components/process/KraftortStep";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations, t } from "@/lib/i18n/translations";
import MraHeader from "@/components/MraHeader";

export interface SliderValues {
  enge_weite: number;
  naehe_distanz: number;
  druck_freiheit: number;
  starre_bewegung: number;
  dunkel_licht: number;
}

const defaultSliders: SliderValues = {
  enge_weite: 50,
  naehe_distanz: 50,
  druck_freiheit: 50,
  starre_bewegung: 50,
  dunkel_licht: 50,
};

const Process = () => {
  const [step, setStep] = useState(0);
  const [sliderValues, setSliderValues] = useState<SliderValues>(defaultSliders);
  const [freitext, setFreitext] = useState("");
  const [momentbildUrl, setMomentbildUrl] = useState<string | null>(null);
  const [momentbildPath, setMomentbildPath] = useState<string | null>(null);
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const tr = translations.process.steps;
  const mainScrollRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    mainScrollRef.current?.scrollTo({ top: 0, behavior: "auto" });
  }, [step]);

  const stepLabels = [
    t(tr.befindlichkeit, lang),
    t(tr.befindlichkeit, lang),
    t(tr.stimmungsbild, lang),
    t(tr.muehle, lang),
    t(tr.muehle, lang),
    t(tr.wiese, lang),
  ];

  const steps = [
    { label: stepLabels[0], component: <SliderIntroStep onNext={() => setStep(1)} /> },
    { label: stepLabels[1], component: (
      <BefindlichkeitStep values={sliderValues} onChange={setSliderValues} freitext={freitext} onFreitextChange={setFreitext} onNext={() => setStep(2)} />
    )},
    { label: stepLabels[2], component: (
      <MomentbildStep
        sliderValues={sliderValues}
        freitext={freitext}
        onImageGenerated={({ imageUrl, imagePath }) => {
          setMomentbildUrl(imageUrl);
          setMomentbildPath(imagePath);
        }}
        onNext={() => setStep(3)}
        onBack={() => setStep(1)}
        momentbildUrl={momentbildUrl}
      />
    )},
    { label: stepLabels[3], component: <MuehlenIntroStep momentbildUrl={momentbildUrl} onNext={() => setStep(4)} /> },
    { label: stepLabels[4], component: <MuehlenStep momentbildUrl={momentbildUrl} onComplete={() => setStep(5)} /> },
    { label: stepLabels[5], component: (
      <KraftortStep sliderValues={sliderValues} freitext={freitext} momentbildPath={momentbildPath} onFinish={() => navigate("/gallery")} />
    )},
  ];

  const progress = ((step + 1) / steps.length) * 100;

  return (
    <div className={`h-[100dvh] flex flex-col overflow-hidden ${step <= 2 ? 'bg-transparent' : 'bg-[hsl(155,35%,15%)]'}`} style={{ overscrollBehavior: "none" }}>
      {step <= 2 && (
        <div className="fixed inset-0 z-0 pointer-events-none">
          <picture aria-hidden="true">
            <source media="(max-width: 768px)" srcSet={brainMeadowMobile} />
            <img src={brainMeadow} alt="" className="w-full h-full object-cover" loading="eager" decoding="async" />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-[hsla(200,30%,75%,0.15)] via-[hsla(42,30%,50%,0.1)] to-[hsla(120,20%,25%,0.7)]" />
        </div>
      )}
      <div className="relative z-10 flex-shrink-0">
        <MraHeader compact />
        <div className="flex items-center justify-center px-4 pb-2">
          <div className="flex items-center gap-2 text-sm text-white/40 font-serif">
            <span className="sm:hidden text-white font-medium">{steps[step].label}</span>
            <div className="hidden sm:flex items-center gap-2">
              {steps.map((s, i) => (
                <span key={i} className={i === step ? "text-white font-medium" : ""}>
                  {i > 0 && " · "}
                  {s.label}
                </span>
              ))}
            </div>
          </div>
        </div>
        <Progress value={progress} className="h-1 rounded-none [&>div]:bg-[hsla(42,65%,55%,0.6)] bg-white/10" />
      </div>

      <main
        ref={mainScrollRef}
        className="relative z-10 flex-1 flex flex-col items-center px-4 sm:px-6 md:px-8 pt-4 sm:pt-6 pb-[max(1rem,env(safe-area-inset-bottom))] overflow-y-auto"
        style={{ WebkitOverflowScrolling: "touch", touchAction: "pan-y" }}
      >
        <div className="w-full max-w-xl lg:max-w-2xl animate-fade-in" key={step}>
          {steps[step].component}
        </div>
      </main>
    </div>
  );
};

export default Process;
