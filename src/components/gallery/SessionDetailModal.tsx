import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations, t } from "@/lib/i18n/translations";

interface Session {
  id: string; slider_values: Record<string, number> | null; freitext: string | null;
  momentbild_url: string | null; kraftort_url: string | null;
  affirmation: string | null; is_favorite: boolean; created_at: string;
}

interface Props {
  session: Session | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const SessionDetailModal = ({ session, open, onOpenChange }: Props) => {
  const { lang } = useLanguage();
  const tr = translations.sessionDetail;

  if (!session) return null;

  const sliders = session.slider_values as Record<string, number> | null;
  const dateLocale = lang === "de" ? "de-DE" : "en-US";
  const date = new Date(session.created_at).toLocaleDateString(dateLocale, { day: "numeric", month: "long", year: "numeric" });

  const SLIDER_KEYS = ["dunkel_licht", "starre_bewegung", "druck_freiheit"] as const;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg p-0 border-0 overflow-hidden"
        style={{ background: "hsl(155, 30%, 12%)", border: "1.5px solid hsla(42, 65%, 55%, 0.35)", boxShadow: "0 0 40px 8px hsla(42, 70%, 50%, 0.15)" }}>
        <DialogHeader className="px-5 pt-5 pb-0">
          <DialogTitle className="font-serif text-white font-light" style={{ fontSize: "20px" }}>{date}</DialogTitle>
        </DialogHeader>

        <div className="px-5 pb-5 space-y-5">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <p className="text-white/50 font-serif" style={{ fontSize: "12px" }}>{t(tr.stimmungsbild, lang)}</p>
              {session.momentbild_url ? (
                <img src={session.momentbild_url} alt={t(tr.stimmungsbild, lang)} className="w-full aspect-square object-cover rounded-xl" style={{ border: "1px solid hsla(42, 65%, 55%, 0.2)" }} />
              ) : (
                <div className="w-full aspect-square rounded-xl flex items-center justify-center" style={{ background: "hsl(155, 30%, 16%)" }}>
                  <p className="text-white/25 font-serif text-xs">\u2014</p>
                </div>
              )}
            </div>
            <div className="space-y-1.5">
              <p className="text-white/50 font-serif" style={{ fontSize: "12px" }}>{t(tr.kraftort, lang)}</p>
              {session.kraftort_url ? (
                <img src={session.kraftort_url} alt={t(tr.kraftort, lang)} className="w-full aspect-square object-cover rounded-xl" style={{ border: "1px solid hsla(42, 65%, 55%, 0.2)" }} />
              ) : (
                <div className="w-full aspect-square rounded-xl flex items-center justify-center" style={{ background: "hsl(155, 30%, 16%)" }}>
                  <p className="text-white/25 font-serif text-xs">\u2014</p>
                </div>
              )}
            </div>
          </div>

          {sliders && Object.keys(sliders).length > 0 && (
            <div className="space-y-3">
              <p className="text-white/50 font-serif" style={{ fontSize: "12px" }}>{t(tr.befindlichkeit, lang)}</p>
              {SLIDER_KEYS.map((key) => {
                const labels = tr.sliders[key];
                const val = sliders[key] ?? 50;
                return (
                  <div key={key} className="space-y-1">
                    <div className="flex justify-between">
                      <span className="text-white/40 font-serif" style={{ fontSize: "11px" }}>{t(labels.left, lang)}</span>
                      <span className="text-white/40 font-serif" style={{ fontSize: "11px" }}>{t(labels.right, lang)}</span>
                    </div>
                    <div className="h-2 rounded-full overflow-hidden" style={{ background: "hsl(155, 30%, 18%)" }}>
                      <div className="h-full rounded-full transition-all" style={{ width: `${val}%`, background: "linear-gradient(90deg, hsla(42,70%,55%,0.5), hsla(42,80%,60%,1))" }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {session.affirmation && (
            <div className="space-y-1.5">
              <p className="text-white/50 font-serif" style={{ fontSize: "12px" }}>{t(tr.affirmation, lang)}</p>
              <p className="font-serif italic" style={{ fontSize: "16px", color: "hsla(42, 80%, 60%, 0.9)" }}>
                „{session.affirmation}"
              </p>
            </div>
          )}

          {session.freitext && (
            <div className="space-y-1.5">
              <p className="text-white/50 font-serif" style={{ fontSize: "12px" }}>{t(tr.notiz, lang)}</p>
              <p className="text-white/80 font-serif italic" style={{ fontSize: "14px" }}>„{session.freitext}"</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default SessionDetailModal;
