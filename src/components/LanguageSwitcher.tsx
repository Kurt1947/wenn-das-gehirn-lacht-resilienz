import { useLanguage } from "@/lib/i18n/LanguageContext";

const LanguageSwitcher = () => {
  const { lang, setLang } = useLanguage();

  return (
    <div
      className="fixed right-3 z-50 flex items-center rounded-full font-serif select-none"
      style={{
        top: "calc(env(safe-area-inset-top, 0px) + 12px)",
        background: "hsla(155, 30%, 12%, 0.85)",
        border: "1px solid hsla(42, 65%, 55%, 0.25)",
        backdropFilter: "blur(8px)",
        fontSize: "12px",
        padding: "3px",
      }}
    >
      <button
        onClick={() => setLang("de")}
        className="px-2.5 py-1 rounded-full transition-all duration-200"
        style={{
          background: lang === "de" ? "hsla(42, 65%, 55%, 0.2)" : "transparent",
          color: lang === "de" ? "hsla(42, 80%, 60%, 1)" : "hsla(0, 0%, 100%, 0.4)",
          fontWeight: lang === "de" ? 600 : 400,
        }}
      >
        DE
      </button>
      <span style={{ color: "hsla(0, 0%, 100%, 0.2)" }}>|</span>
      <button
        onClick={() => setLang("en")}
        className="px-2.5 py-1 rounded-full transition-all duration-200"
        style={{
          background: lang === "en" ? "hsla(42, 65%, 55%, 0.2)" : "transparent",
          color: lang === "en" ? "hsla(42, 80%, 60%, 1)" : "hsla(0, 0%, 100%, 0.4)",
          fontWeight: lang === "en" ? 600 : 400,
        }}
      >
        EN
      </button>
    </div>
  );
};

export default LanguageSwitcher;
