import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import laughingBrain from "@/assets/laughing-brain.jpg";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations, t } from "@/lib/i18n/translations";
import MraHeader from "@/components/MraHeader";

const sectionVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 0.5, ease: "easeOut" as const },
  }),
};

const Info = () => {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const tr = translations.info;

  return (
    <div className="min-h-[100dvh] overflow-y-auto" style={{ background: "hsl(155, 35%, 15%)", overscrollBehavior: "none" }}>
      <MraHeader />

      <main className="px-6 md:px-8 pb-10 max-w-lg md:max-w-xl lg:max-w-2xl mx-auto mt-4 sm:mt-8">
        <motion.div className="header flex flex-col items-center text-center mb-6"
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}>
          <img src={laughingBrain} alt={lang === "de" ? "Lachendes Gehirn" : "Laughing brain"}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover mb-3"
            style={{ border: "2px solid hsla(42, 65%, 55%, 0.35)", boxShadow: "0 0 30px hsla(42, 70%, 50%, 0.12)" }} />
          <h1 className="font-serif font-semibold tracking-wide text-xl sm:text-2xl" style={{ lineHeight: 1.3, color: "hsl(0, 0%, 100%)" }}>
            {t(tr.title, lang)}
          </h1>
          <div className="mt-2 rounded-full" style={{ width: 40, height: 2, background: "linear-gradient(90deg, transparent, hsla(42, 65%, 55%, 0.6), transparent)" }} />
        </motion.div>

        <div className="space-y-5">
          <motion.section custom={0} variants={sectionVariants} initial="hidden" animate="visible" className="space-y-1.5">
            <h3 className="font-serif font-medium tracking-wide text-base sm:text-[17px]" style={{ color: "hsla(42, 55%, 70%, 0.95)" }}>{t(tr.section1Title, lang)}</h3>
            <p className="font-sans leading-relaxed text-sm sm:text-[15px]" style={{ lineHeight: 1.65, color: "hsla(0, 0%, 100%, 0.72)" }}>{t(tr.section1, lang)}</p>
          </motion.section>

          <motion.section custom={1} variants={sectionVariants} initial="hidden" animate="visible" className="space-y-1.5">
            <h3 className="font-serif font-medium tracking-wide text-base sm:text-[17px]" style={{ color: "hsla(42, 55%, 70%, 0.95)" }}>{t(tr.section2Title, lang)}</h3>
            <p className="font-sans leading-relaxed text-sm sm:text-[15px]" style={{ lineHeight: 1.65, color: "hsla(0, 0%, 100%, 0.72)" }}>{t(tr.section2, lang)}</p>
          </motion.section>

          <motion.section custom={2} variants={sectionVariants} initial="hidden" animate="visible" className="space-y-1.5">
            <h3 className="font-serif font-medium tracking-wide text-base sm:text-[17px]" style={{ color: "hsla(42, 55%, 70%, 0.95)" }}>{t(tr.section3Title, lang)}</h3>
            <p className="font-sans leading-relaxed text-sm sm:text-[15px]" style={{ lineHeight: 1.65, color: "hsla(0, 0%, 100%, 0.72)" }}>{t(tr.section3a, lang)}</p>
            <p className="font-sans leading-relaxed text-sm sm:text-[15px]" style={{ lineHeight: 1.65, color: "hsla(0, 0%, 100%, 0.72)" }}>{t(tr.section3b, lang)}</p>
            <p className="font-serif font-semibold text-center pt-1 whitespace-pre-line text-base" style={{ lineHeight: 1.5, color: "hsl(0, 0%, 100%)" }}>
              {t(tr.section3motto, lang)}
            </p>
          </motion.section>

          <motion.section custom={3} variants={sectionVariants} initial="hidden" animate="visible"
            className="rounded-2xl p-4" style={{ background: "hsla(155, 30%, 12%, 0.7)", border: "1px solid hsla(42, 65%, 55%, 0.15)", backdropFilter: "blur(8px)" }}>
            <p className="font-sans leading-relaxed text-sm sm:text-[15px]" style={{ lineHeight: 1.7, color: "hsla(0, 0%, 100%, 0.55)" }}>{t(tr.disclaimer, lang)}</p>
          </motion.section>
        </div>

        <motion.div className="flex justify-center pt-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7, duration: 0.5 }}>
          <Button onClick={() => navigate("/gallery")}
            className="font-serif text-base sm:text-lg px-10 sm:px-12 py-5 rounded-full border-none active:scale-95 transition-all duration-150"
            style={{ background: "linear-gradient(135deg, hsl(150, 25%, 35%), hsla(42, 65%, 45%, 0.8))", color: "hsl(40, 33%, 96%)", boxShadow: "0 4px 20px hsla(42, 70%, 50%, 0.2)" }}>
            {t(tr.back, lang)}
          </Button>
        </motion.div>
      </main>
    </div>
  );
};

export default Info;
