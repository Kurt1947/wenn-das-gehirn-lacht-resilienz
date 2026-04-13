import { useState, useRef, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations, t } from "@/lib/i18n/translations";

interface Props {
  momentbildUrl: string | null;
  onComplete: () => void;
}

const haptic = (pattern?: number[]) => {
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    navigator.vibrate(pattern || [8]);
  }
};

function angleFromCenter(cx: number, cy: number, px: number, py: number): number {
  const rad = Math.atan2(px - cx, -(py - cy));
  return ((rad * 180) / Math.PI + 360) % 360;
}

const SEGMENTS = 36;

export const MuehlenStep = ({ momentbildUrl, onComplete }: Props) => {
  const [visited, setVisited] = useState<Set<number>>(new Set());
  const [done, setDone] = useState(false);
  const [tracing, setTracing] = useState(false);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const { lang } = useLanguage();
  const tr = translations.muehle;

  const circleRef = useRef<SVGSVGElement>(null);
  const lastSegRef = useRef<number | null>(null);
  const hapticTickRef = useRef(0);

  const progress = Math.min(visited.size / SEGMENTS, 1);

  useEffect(() => {
    let mounted = true;
    import("@/assets/muehle-video.mp4").then((mod) => {
      if (mounted) setVideoSrc(mod.default);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const handleMove = useCallback((clientX: number, clientY: number) => {
    if (done) return;
    const svg = circleRef.current;
    if (!svg) return;

    const rect = svg.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const angle = angleFromCenter(cx, cy, clientX, clientY);
    const seg = Math.floor(angle / (360 / SEGMENTS));

    const dx = clientX - cx;
    const dy = clientY - cy;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const radius = rect.width / 2;
    const ringWidth = radius * 0.35;
    if (dist < radius - ringWidth || dist > radius + ringWidth * 0.3) return;

    if (!tracing) setTracing(true);

    setVisited(prev => {
      if (prev.has(seg)) return prev;
      const next = new Set(prev);
      next.add(seg);

      hapticTickRef.current++;
      if (hapticTickRef.current % 3 === 0) {
        haptic([10, 5, 10]);
      }

      if (next.size >= SEGMENTS) {
        haptic([30, 50, 30, 50, 30]);
        setDone(true);
      }
      return next;
    });

    lastSegRef.current = seg;
  }, [done, tracing]);

  const onPointerMove = useCallback((e: React.PointerEvent) => {
    if (e.buttons > 0 || e.pointerType === "touch") {
      handleMove(e.clientX, e.clientY);
    }
  }, [handleMove]);

  const onPointerDown = useCallback((e: React.PointerEvent) => {
    (e.target as Element)?.setPointerCapture?.(e.pointerId);
    handleMove(e.clientX, e.clientY);
  }, [handleMove]);

  const circleRadius = 120;
  const segArcs = Array.from({ length: SEGMENTS }, (_, i) => {
    const startAngle = (i * 360) / SEGMENTS - 90;
    const endAngle = ((i + 1) * 360) / SEGMENTS - 90;
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;
    const x1 = 160 + circleRadius * Math.cos(startRad);
    const y1 = 160 + circleRadius * Math.sin(startRad);
    const x2 = 160 + circleRadius * Math.cos(endRad);
    const y2 = 160 + circleRadius * Math.sin(endRad);
    return { d: `M ${x1} ${y1} A ${circleRadius} ${circleRadius} 0 0 1 ${x2} ${y2}`, visited: visited.has(i) };
  });

  return (
    <div className="flex flex-col items-center w-full max-w-[430px] mx-auto px-4 pb-safe relative overflow-x-hidden">
      <h1
        className="font-serif font-light text-white text-center mb-1 leading-tight"
        style={{ fontSize: "clamp(24px, 7vw, 32px)", lineHeight: 1.15 }}
      >
        {t(tr.title, lang)} <span className="font-medium">{t(tr.titleBold, lang)}</span>.
      </h1>

      <p
        className="font-serif text-center mb-5 whitespace-pre-line"
        style={{ fontSize: "15px", color: "hsla(40, 30%, 85%, 0.55)" }}
      >
        {done
          ? t(tr.done, lang)
          : tracing
            ? t(tr.tracing, lang)
            : t(tr.instruction, lang)}
      </p>

      <div
        className="relative flex items-center justify-center select-none"
        style={{ width: "min(85vw, 320px)", aspectRatio: "1" }}
      >
        {videoSrc ? (
          <video
            src={videoSrc}
            autoPlay
            loop
            muted
            playsInline
            preload="none"
            className="absolute inset-0 w-full h-full object-cover rounded-full"
            style={{ filter: done ? "brightness(1.2) saturate(1.3)" : "brightness(0.85)", transition: "filter 0.8s ease" }}
          />
        ) : (
          <div
            className="absolute inset-0 rounded-full"
            style={{ background: "radial-gradient(circle, hsla(42,45%,34%,0.6) 0%, hsla(155,30%,16%,0.9) 75%)" }}
          />
        )}
        <div className="absolute inset-0 rounded-full" style={{ background: "radial-gradient(circle, transparent 55%, hsla(155,35%,15%,0.7) 100%)" }} />

        <svg
          ref={circleRef}
          viewBox="0 0 320 320"
          className="absolute inset-0 w-full h-full touch-none"
          style={{ cursor: done ? "default" : "crosshair" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
        >
          <circle cx="160" cy="160" r={circleRadius} fill="none" stroke="hsla(42, 60%, 55%, 0.2)" strokeWidth="8" />
          {segArcs.map((seg, i) => (
            <path key={i} d={seg.d} fill="none" stroke={seg.visited ? "hsla(42, 80%, 60%, 0.9)" : "transparent"} strokeWidth="8" strokeLinecap="round"
              style={{ filter: seg.visited ? "drop-shadow(0 0 6px hsla(42,80%,55%,0.6))" : "none", transition: "stroke 0.15s ease" }}
            />
          ))}
          {!tracing && !done && (
            <circle cx="160" cy="160" r={circleRadius} fill="none" stroke="hsla(42, 60%, 60%, 0.35)" strokeWidth="10" style={{ animation: "millGearPulse 2s ease-in-out infinite" }} />
          )}
          {momentbildUrl && !done && (
            <foreignObject x={160 - 40 * (1 - progress)} y={160 - 40 * (1 - progress)} width={80 * (1 - progress)} height={80 * (1 - progress)}>
              <div className="w-full h-full rounded-full overflow-hidden" style={{ opacity: Math.max(0, 1 - progress * 1.5), filter: `blur(${progress * 8}px)`, transition: "all 0.2s" }}>
                <img src={momentbildUrl} alt="" className="w-full h-full object-cover" />
              </div>
            </foreignObject>
          )}
          {done && (
            <g style={{ animation: "fade-in 0.5s ease-out" }}>
              <circle cx="160" cy="160" r="30" fill="hsla(42,70%,55%,0.15)" />
              <path d="M145 160 L155 170 L175 150" stroke="hsla(42,80%,60%,0.9)" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ filter: "drop-shadow(0 0 8px hsla(42,80%,55%,0.6))" }} />
            </g>
          )}
        </svg>
      </div>

      <div className="mt-4 w-full max-w-[200px]">
        <div className="h-1 rounded-full overflow-hidden" style={{ background: "hsla(42,30%,50%,0.15)" }}>
          <div className="h-full rounded-full" style={{ width: `${progress * 100}%`, background: "linear-gradient(90deg, hsla(42,70%,50%,0.6), hsla(42,80%,60%,0.9))", transition: "width 0.2s ease" }} />
        </div>
      </div>

      {!done && (
        <button
          onClick={() => { setDone(true); setVisited(new Set(Array.from({ length: SEGMENTS }, (_, i) => i))); }}
          className="mt-4 font-serif italic text-white/30 hover:text-white/50 transition-colors"
          style={{ fontSize: "13px" }}
        >
          {t(tr.skip, lang)}
        </button>
      )}

      {done && (
        <div className="flex flex-col items-center animate-fade-in mt-6 w-full px-4">
          <Button
            onClick={() => { haptic(); onComplete(); }}
            variant="outline"
            className="w-full gap-2 font-serif font-medium
              bg-[hsl(155,35%,18%)] text-white border-[hsla(42,70%,55%,0.5)]
              hover:bg-[hsl(155,35%,22%)] hover:border-[hsla(42,70%,55%,0.8)]"
            style={{ height: "56px", borderRadius: "16px", fontSize: "16px" }}
          >
            <span>{t(tr.cta, lang)}</span>
          </Button>
        </div>
      )}
    </div>
  );
};
