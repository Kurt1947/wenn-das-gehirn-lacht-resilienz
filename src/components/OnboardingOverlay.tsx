import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ImageIcon, Cog, Sun, Images, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations, t } from "@/lib/i18n/translations";

const ONBOARDING_KEY = "onboarding-seen";

const stepIcons = [Sparkles, ImageIcon, Cog, Sun, Images];

const OnboardingOverlay = () => {
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const tr = translations.onboarding;

  useEffect(() => {
    const seen = localStorage.getItem(ONBOARDING_KEY);
    if (!seen) setVisible(true);
  }, []);

  const dismiss = () => {
    localStorage.setItem(ONBOARDING_KEY, "true");
    setVisible(false);
    navigate("/process");
  };

  const close = () => {
    localStorage.setItem(ONBOARDING_KEY, "true");
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-50 flex items-center justify-center px-5"
          style={{ background: "hsla(155, 35%, 8%, 0.92)", backdropFilter: "blur(12px)" }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="w-full max-w-[400px] rounded-3xl p-6 space-y-6"
            style={{
              background: "hsl(155, 30%, 13%)",
              border: "1.5px solid hsla(42, 65%, 55%, 0.3)",
              boxShadow: "0 8px 40px hsla(42, 70%, 50%, 0.1), 0 0 80px hsla(155, 30%, 10%, 0.5)",
            }}
          >
            <button onClick={close} className="absolute top-4 right-4 text-white/40 hover:text-white/70 transition-colors">
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-2">
              <h3 className="font-serif text-white font-light" style={{ fontSize: "28px" }}>
                {t(tr.title, lang)}
              </h3>
              <p className="font-serif text-white/50" style={{ fontSize: "14px" }}>
                {t(tr.subtitle, lang)}
              </p>
            </div>

            <div className="space-y-4">
              {tr.steps.map((step, i) => {
                const Icon = stepIcons[i];
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.12 }}
                    className="flex items-start gap-4"
                  >
                    <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
                      style={{ background: "hsla(42, 65%, 55%, 0.12)", border: "1px solid hsla(42, 65%, 55%, 0.25)" }}>
                      <Icon className="w-4 h-4" style={{ color: "hsla(42, 80%, 60%, 0.9)" }} />
                    </div>
                    <div>
                      <p className="font-serif text-white font-medium" style={{ fontSize: "17px" }}>
                        {t(step.title, lang)}
                      </p>
                      <p className="font-serif text-white/55" style={{ fontSize: "13px", lineHeight: "1.5" }}>
                        {t(step.description, lang)}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.9, duration: 0.5, type: "spring", stiffness: 200, damping: 20 }}
            >
              <motion.div
                animate={{ boxShadow: ["0 4px 16px hsla(42, 70%, 50%, 0.2)", "0 4px 24px hsla(42, 70%, 50%, 0.45)", "0 4px 16px hsla(42, 70%, 50%, 0.2)"] }}
                transition={{ delay: 1.5, duration: 2, repeat: 1 }}
                style={{ borderRadius: 14 }}
              >
                <Button
                  onClick={dismiss}
                  className="w-full font-serif font-medium active:scale-95 transition-all duration-150 border-none"
                  style={{ height: 48, borderRadius: 14, fontSize: 15, background: "linear-gradient(135deg, hsl(150, 25%, 35%), hsla(42, 65%, 45%, 0.8))", color: "hsl(40, 33%, 96%)" }}
                >
                  <span>{t(tr.cta, lang)}</span>
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default OnboardingOverlay;
