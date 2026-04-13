import * as React from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";

/* ── Haptic helpers ─────────────────────────────────── */
function triggerHaptic() {
  if (typeof navigator !== "undefined" && navigator.vibrate) {
    navigator.vibrate(6);
  }
}
function triggerEndHaptic() {
  if (typeof navigator !== "undefined" && navigator.vibrate) {
    navigator.vibrate([14, 40, 14]);
  }
}

/* ── Gradient colors (edel auf Tannengrün) ──────────── */
// Deep muted red → warm gold/ocher → living green-gold
const TRACK_GRADIENT =
  "linear-gradient(to right, hsl(0, 40%, 32%), hsl(35, 50%, 50%), hsl(80, 45%, 48%))";

/** Returns an ambient glow color based on slider position */
function ambientColor(pct: number): string {
  // 0 = deep red, 50 = gold, 100 = green-gold
  if (pct < 50) {
    const t = pct / 50;
    // red → gold
    const h = 0 + t * 35;
    const s = 40 + t * 10;
    const l = 32 + t * 18;
    return `hsla(${h}, ${s}%, ${l}%, 0.25)`;
  }
  const t = (pct - 50) / 50;
  // gold → green
  const h = 35 + t * 45;
  const s = 50 - t * 5;
  const l = 50 - t * 2;
  return `hsla(${h}, ${s}%, ${l}%, 0.25)`;
}

interface SliderProps extends React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root> {
  haptic?: boolean;
  glowing?: boolean;
  trackGradient?: string;
}

const Slider = React.forwardRef<
  React.ElementRef<typeof SliderPrimitive.Root>,
  SliderProps
>(({ className, onValueChange, haptic = true, glowing = false, trackGradient, value, defaultValue, ...props }, ref) => {
  const currentValue = (value?.[0] ?? defaultValue?.[0] ?? 50) as number;
  const prevRef = React.useRef(currentValue);
  const [dragging, setDragging] = React.useState(false);

  const handleValueChange = React.useCallback(
    (val: number[]) => {
      const v = val[0];
      if (haptic) {
        const prev = prevRef.current;
        if ((v <= 1 && prev > 1) || (v >= 99 && prev < 99)) {
          triggerEndHaptic();
        } else {
          triggerHaptic();
        }
        prevRef.current = v;
      }
      onValueChange?.(val);
    },
    [haptic, onValueChange]
  );

  const pct = currentValue;
  const intensity = pct / 100;

  // Ambient glow around the whole slider, shifts with value
  const ambient = ambientColor(pct);

  // Golden glow intensifies while dragging, fades on release
  const glowOpacity = glowing
    ? dragging
      ? 0.35 + intensity * 0.5
      : 0.12 + intensity * 0.18
    : 0;
  const glowSpread = dragging ? 10 + intensity * 18 : 6 + intensity * 10;

  return (
    <SliderPrimitive.Root
      ref={ref}
      value={value}
      defaultValue={defaultValue}
      onValueChange={handleValueChange}
      onPointerDown={() => setDragging(true)}
      onPointerUp={() => setDragging(false)}
      onPointerLeave={() => setDragging(false)}
      className={cn(
        "relative flex w-full touch-none select-none items-center group/slider",
        className
      )}
      style={{
        // subtle ambient background glow that shifts with position
        filter: glowing && dragging ? `drop-shadow(0 0 12px ${ambient})` : "none",
        transition: "filter 0.4s ease-out",
      }}
      {...props}
    >
      {/* Track – gradient from dark red → gold → green */}
      <SliderPrimitive.Track
        className={cn(
          "relative h-[9px] w-full grow overflow-visible rounded-full",
          dragging && "slider-string-vibrate"
        )}
        style={{
          background: trackGradient || TRACK_GRADIENT,
          boxShadow: glowing
            ? `0 0 ${4 + intensity * 8}px ${ambient}`
            : "none",
          transition: "box-shadow 0.3s ease-out",
        }}
      >
        {/* Range overlay – subtle brightening up to thumb position */}
        <SliderPrimitive.Range
          className="absolute h-full rounded-full"
          style={{
            background: "hsla(42, 50%, 65%, 0.15)",
          }}
        />
      </SliderPrimitive.Track>

      {/* Thumb – cream white circle with color-shifting glow */}
      <SliderPrimitive.Thumb
        className={cn(
          "block rounded-full",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30",
          "disabled:pointer-events-none disabled:opacity-50",
          dragging ? "scale-110" : "scale-100"
        )}
        style={{
          width: 38,
          height: 38,
          background: "hsl(40, 30%, 95%)",
          border: "none",
          boxShadow: glowing
            ? `0 0 ${glowSpread}px ${glowSpread * 0.35}px ${ambient.replace("0.25", String(glowOpacity))}`
            : "none",
          transition: "box-shadow 0.25s ease-out, transform 0.15s ease-out",
        }}
      />
    </SliderPrimitive.Root>
  );
});

Slider.displayName = SliderPrimitive.Root.displayName;

export { Slider };
