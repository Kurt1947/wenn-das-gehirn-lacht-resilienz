import { useNavigate, useLocation } from "react-router-dom";
import { Home } from "lucide-react";

interface MraHeaderProps {
  compact?: boolean;
}

const MraHeader = ({ compact = false }: MraHeaderProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === "/";

  return (
    <header
      className={`flex items-center justify-between w-full max-w-6xl mx-auto relative z-20 ${compact ? "py-1.5" : "py-3"}`}
      style={{
        paddingInline: "clamp(0.75rem, 2vw, 1.5rem)",
        paddingTop: compact
          ? "calc(env(safe-area-inset-top, 0px) + 0.65rem)"
          : "calc(env(safe-area-inset-top, 0px) + clamp(0.9rem, 2.8vw, 1.8rem))",
      }}
    >
      {/* Home button – hidden on home page */}
      {!isHome ? (
        <button
          onClick={() => navigate("/")}
          className="rounded-full flex items-center justify-center transition-all active:scale-90 flex-shrink-0"
          style={{
            width: "clamp(38px, 4.2vw, 54px)",
            height: "clamp(38px, 4.2vw, 54px)",
            background: "hsla(0,0%,0%,0.35)",
            backdropFilter: "blur(6px)",
            border: "1px solid hsla(0,0%,100%,0.15)",
          }}
          aria-label="Go to home"
        >
          <Home className="text-white" style={{ width: "clamp(18px, 2vw, 28px)", height: "clamp(18px, 2vw, 28px)" }} />
        </button>
      ) : (
        <div className="flex-shrink-0" style={{ width: "clamp(38px, 4.2vw, 54px)" }} />
      )}

      {/* MRA Branding */}
      <div className="flex flex-col items-center text-center leading-none">
        <div className="flex items-center" style={{ gap: "0.35em" }}>
          <span
            className="tracking-[0.35em] uppercase font-sans font-bold"
            style={{ fontSize: "clamp(18px, 2.6vw, 30px)", color: "white", textShadow: "0 2px 8px rgba(0,0,0,0.5)" }}
          >
            MRA
          </span>
          <svg
            viewBox="0 0 64 64"
            fill="none"
            className="drop-shadow-lg"
            style={{ width: "clamp(18px, 2.6vw, 30px)", height: "clamp(18px, 2.6vw, 30px)" }}
          >
            {[0, 60, 120, 180, 240, 300].map((angle) => (
              <ellipse
                key={angle}
                cx="32"
                cy="14"
                rx="6"
                ry="16"
                fill="white"
                opacity="0.9"
                transform={`rotate(${angle} 32 32)`}
              />
            ))}
            <circle cx="32" cy="32" r="4" fill="white" />
          </svg>
        </div>
        <span
          className="tracking-[0.2em] uppercase font-sans font-bold mt-1"
          style={{ fontSize: "clamp(11px, 1.3vw, 18px)", color: "hsla(0, 0%, 100%, 0.9)", textShadow: "0 1px 6px rgba(0,0,0,0.5)" }}
        >
          Mental-Recycling-Aktiv
        </span>
      </div>

      {/* Spacer to balance layout */}
      <div className="flex-shrink-0" style={{ width: "clamp(38px, 4.2vw, 54px)" }} />
    </header>
  );
};

export default MraHeader;
