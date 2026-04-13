import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Share, MoreVertical, Plus, Download } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations, t } from "@/lib/i18n/translations";
import MraHeader from "@/components/MraHeader";

const Install = () => {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const tr = translations.install;

  const iphoneIcons = [
    <Share className="w-4 h-4 shrink-0" style={{ color: "hsla(42,80%,60%,1)" }} />,
    <Plus className="w-4 h-4 shrink-0" style={{ color: "hsla(42,80%,60%,1)" }} />,
    <Download className="w-4 h-4 shrink-0" style={{ color: "hsla(42,80%,60%,1)" }} />,
  ];
  const androidIcons = [
    <MoreVertical className="w-4 h-4 shrink-0" style={{ color: "hsla(42,80%,60%,1)" }} />,
    <Download className="w-4 h-4 shrink-0" style={{ color: "hsla(42,80%,60%,1)" }} />,
    <Plus className="w-4 h-4 shrink-0" style={{ color: "hsla(42,80%,60%,1)" }} />,
  ];

  return (
    <div className="min-h-[100dvh] bg-[hsl(155,35%,15%)] overflow-y-auto" style={{ overscrollBehavior: "none" }}>
      <MraHeader />
      <h2 className="font-serif text-white font-light text-center mb-4" style={{ fontSize: "22px" }}>{t(tr.title, lang)}</h2>

      <main className="px-6 md:px-8 pb-16 max-w-lg md:max-w-2xl lg:max-w-3xl mx-auto">
        <div className="text-center mb-10 animate-fade-in" style={{ animationDelay: "0.1s", animationFillMode: "both" }}>
          <div className="mx-auto mb-6 w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, hsla(42,70%,55%,0.2), hsla(155,35%,25%,0.3))", border: "1.5px solid hsla(42,65%,55%,0.3)" }}>
            <Download className="w-9 h-9" style={{ color: "hsla(42,80%,60%,1)" }} />
          </div>
          <p className="font-serif text-white/70 leading-relaxed" style={{ fontSize: "16px", lineHeight: "1.7" }}>{t(tr.intro, lang)}</p>
        </div>

        {/* iPhone */}
        <div className="rounded-2xl p-6 mb-6 animate-fade-in"
          style={{ animationDelay: "0.25s", animationFillMode: "both", background: "hsl(155,30%,12%)", border: "1.5px solid hsla(42,65%,55%,0.25)" }}>
          <h3 className="font-serif text-white mb-5 flex items-center gap-2" style={{ fontSize: "19px" }}>{t(tr.iphoneTitle, lang)}</h3>
          <ol className="space-y-4">
            {tr.iphoneSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "hsla(42,70%,55%,0.12)", border: "1px solid hsla(42,65%,55%,0.2)" }}>
                  {iphoneIcons[i]}
                </span>
                <p className="font-serif text-white/80" style={{ fontSize: "15px", lineHeight: "1.6" }}>{t(step, lang)}</p>
              </li>
            ))}
          </ol>
          <p className="font-serif italic text-white/40 mt-4" style={{ fontSize: "13px" }}>{t(tr.iphoneNote, lang)}</p>
        </div>

        {/* Android */}
        <div className="rounded-2xl p-6 mb-10 animate-fade-in"
          style={{ animationDelay: "0.4s", animationFillMode: "both", background: "hsl(155,30%,12%)", border: "1.5px solid hsla(42,65%,55%,0.25)" }}>
          <h3 className="font-serif text-white mb-5 flex items-center gap-2" style={{ fontSize: "19px" }}>{t(tr.androidTitle, lang)}</h3>
          <ol className="space-y-4">
            {tr.androidSteps.map((step, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                  style={{ background: "hsla(42,70%,55%,0.12)", border: "1px solid hsla(42,65%,55%,0.2)" }}>
                  {androidIcons[i]}
                </span>
                <p className="font-serif text-white/80" style={{ fontSize: "15px", lineHeight: "1.6" }}>{t(step, lang)}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="text-center animate-fade-in" style={{ animationDelay: "0.55s", animationFillMode: "both" }}>
          <Button onClick={() => navigate("/")} variant="outline"
            className="w-full gap-2 font-serif font-medium bg-[hsl(155,35%,18%)] text-white border-[hsla(42,70%,55%,0.5)] hover:bg-[hsl(155,35%,22%)] hover:border-[hsla(42,70%,55%,0.8)]"
            style={{ height: "54px", borderRadius: "16px", fontSize: "16px" }}>
            {t(tr.backHome, lang)}
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Install;
