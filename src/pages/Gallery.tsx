import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Heart, Plus, Home, Info, Trash2 } from "lucide-react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import SessionDetailModal from "@/components/gallery/SessionDetailModal";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translations, t } from "@/lib/i18n/translations";
import MraHeader from "@/components/MraHeader";
import { resolveSessionImageUrl } from "@/lib/storage-image";

interface Session {
  id: string; slider_values: Record<string, number> | null; freitext: string | null;
  momentbild_url: string | null; kraftort_url: string | null;
  affirmation: string | null; is_favorite: boolean; created_at: string;
}

const Gallery = () => {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedSession, setSelectedSession] = useState<Session | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const navigate = useNavigate();
  const { toast } = useToast();
  const { lang } = useLanguage();
  const tr = translations.gallery;

  const fetchSessions = useCallback(async () => {
    const { data, error } = await supabase.from("sessions").select("*").order("created_at", { ascending: false });
    if (error) {
      toast({ title: t(tr.error, lang), description: error.message, variant: "destructive" });
    } else {
      const signedSessions = await Promise.all(
        (data || []).map(async (session) => ({
          ...session,
          momentbild_url: await resolveSessionImageUrl(session.momentbild_url),
          kraftort_url: await resolveSessionImageUrl(session.kraftort_url),
        })),
      );
      setSessions(signedSessions);
    }
    setLoading(false);
  }, [toast, tr.error, lang]);

  useEffect(() => { fetchSessions(); }, [fetchSessions]);

  const toggleFavorite = async (id: string, current: boolean) => {
    const { error } = await supabase.from("sessions").update({ is_favorite: !current }).eq("id", id);
    if (!error) setSessions((prev) => prev.map((s) => (s.id === id ? { ...s, is_favorite: !current } : s)));
  };

  const deleteSession = async (id: string) => {
    const { error } = await supabase.from("sessions").delete().eq("id", id);
    if (error) {
      toast({ title: t(tr.error, lang), description: error.message, variant: "destructive" });
    } else {
      if (navigator.vibrate) navigator.vibrate([30, 50, 60]);
      setRemovingId(id);
      setTimeout(() => {
        setSessions((prev) => prev.filter((s) => s.id !== id));
        setRemovingId(null);
        toast({ title: t(tr.deleted, lang) });
      }, 500);
    }
    setDeleteTarget(null);
  };

  const dateLocale = lang === "de" ? "de-DE" : "en-US";

  return (
    <div className="min-h-[100dvh] bg-[hsl(155,35%,15%)] overflow-y-auto" style={{ overscrollBehavior: "none" }}>
      <MraHeader />
      <h2 className="font-serif text-white font-light text-center mb-2" style={{ fontSize: "22px" }}>{t(tr.title, lang)}</h2>

      <main className="px-4 sm:px-6 md:px-8 lg:px-12 pb-12 max-w-7xl mx-auto">
        {sessions.length > 0 && (
          <div className="rounded-xl px-5 py-3 mb-6 text-center font-serif italic"
            style={{ fontSize: "14px", lineHeight: "1.6", color: "hsla(0, 0%, 100%, 0.75)", border: "1px solid hsla(42, 65%, 55%, 0.2)" }}>
            {t(tr.banner, lang)}
          </div>
        )}

        <div className="flex justify-between items-center mb-8">
          <p className="text-white/50 font-serif" style={{ fontSize: "15px" }}>
            {sessions.length} {sessions.length === 1 ? t(tr.session, lang) : t(tr.sessions, lang)}
          </p>
          <Button onClick={() => navigate("/process")} variant="outline"
            className="rounded-full gap-2 font-serif font-medium bg-[hsl(155,35%,18%)] text-white border-[hsla(42,70%,55%,0.5)] hover:bg-[hsl(155,35%,22%)] hover:border-[hsla(42,70%,55%,0.8)]"
            style={{ borderRadius: "9999px", fontSize: "15px" }}>
            <Plus className="w-4 h-4" /> {t(tr.newSession, lang)}
          </Button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="aspect-square rounded-2xl animate-pulse" style={{ background: "hsl(155, 30%, 12%)" }} />
            ))}
          </div>
        ) : sessions.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-white/50 font-serif mb-4" style={{ fontSize: "18px" }}>{t(tr.empty, lang)}</p>
            <Button onClick={() => navigate("/process")} variant="outline"
              className="rounded-full font-serif font-medium bg-[hsl(155,35%,18%)] text-white border-[hsla(42,70%,55%,0.5)] hover:bg-[hsl(155,35%,22%)] hover:border-[hsla(42,70%,55%,0.8)]">
              {t(tr.firstProcess, lang)}
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sessions.map((session, index) => (
              <div key={session.id} className="space-y-3" style={{
                opacity: removingId === session.id ? 0 : undefined,
                transform: removingId === session.id ? 'scale(0.85) translateY(20px)' : undefined,
                filter: removingId === session.id ? 'blur(4px)' : undefined,
                transition: removingId === session.id ? 'opacity 0.5s ease-out, transform 0.5s ease-out, filter 0.5s ease-out' : undefined,
                animation: removingId !== session.id ? `galleryCardEnter 0.7s ease-out ${index * 0.12}s forwards` : undefined,
                ...(removingId !== session.id && !removingId ? { opacity: 0 } : {}),
              }}>
                <div className="group relative rounded-2xl overflow-hidden cursor-pointer transition-all duration-500 hover:scale-[1.02]"
                  onClick={() => setSelectedSession(session)}
                  style={{ border: "2px solid hsla(42, 65%, 55%, 0.35)", boxShadow: "0 0 20px 4px hsla(42, 70%, 50%, 0.12), inset 0 0 30px hsla(42, 60%, 50%, 0.05)", background: "hsl(155, 30%, 12%)" }}>
                  <div className="absolute inset-[6px] rounded-xl pointer-events-none z-10" style={{ border: "1px solid hsla(42, 65%, 55%, 0.15)" }} />
                  {session.kraftort_url ? (
                    <img src={session.kraftort_url} alt={lang === "de" ? "Kraftort" : "Power place"} className="w-full aspect-square object-cover" loading="lazy" />
                  ) : (
                    <div className="w-full aspect-square flex items-center justify-center" style={{ background: "hsl(155, 30%, 12%)" }}>
                      <p className="text-white/30 font-serif" style={{ fontSize: "15px" }}>{t(tr.noImage, lang)}</p>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 z-20">
                    {session.freitext && <p className="text-white/70 font-serif italic text-xs mt-1 line-clamp-2">„{session.freitext}"</p>}
                  </div>
                  <button onClick={(e) => { e.stopPropagation(); toggleFavorite(session.id, session.is_favorite); }}
                    className="absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm transition-colors z-20"
                    style={{ background: "hsla(155, 30%, 12%, 0.7)", border: "1px solid hsla(42, 65%, 55%, 0.25)" }}>
                    <Heart className={`w-4 h-4 ${session.is_favorite ? "fill-[hsla(42,80%,60%,1)] text-[hsla(42,80%,60%,1)]" : "text-white/50"}`} />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); setDeleteTarget(session.id); }}
                    className="absolute top-3 left-3 p-2 rounded-full backdrop-blur-sm transition-colors opacity-70 md:opacity-0 md:group-hover:opacity-100 z-20 active:scale-90"
                    style={{ background: "hsla(155, 30%, 12%, 0.7)", border: "1px solid hsla(0, 0%, 100%, 0.15)" }}>
                    <Trash2 className="w-4 h-4 text-white/50 hover:text-red-400" />
                  </button>
                </div>

                {session.affirmation && (
                  <button onClick={(e) => {
                    e.stopPropagation();
                    navigator.clipboard.writeText(session.affirmation!);
                    setCopiedId(session.id);
                    toast({ title: t(tr.copyToast, lang) });
                    setTimeout(() => setCopiedId(null), 2000);
                  }}
                    className="font-serif italic text-center px-2 cursor-pointer transition-all duration-300 hover:scale-[1.03] w-full bg-transparent border-0"
                    style={{ fontSize: "14px", lineHeight: "1.6", color: copiedId === session.id ? "hsla(42, 90%, 70%, 1)" : "hsla(42, 80%, 60%, 0.9)" }}>
                    „{session.affirmation}"
                    <span className="block font-serif text-white/30 mt-0.5 transition-opacity" style={{ fontSize: "11px", fontStyle: "normal", opacity: copiedId === session.id ? 0 : 1 }}>
                      {t(tr.tapToCopy, lang)}
                    </span>
                    {copiedId === session.id && (
                      <span className="block text-white/50 mt-0.5 animate-fade-in" style={{ fontSize: "11px", fontStyle: "normal" }}>{t(tr.copied, lang)}</span>
                    )}
                  </button>
                )}

                <p className="text-white/40 font-serif text-center" style={{ fontSize: "13px" }}>
                  {new Date(session.created_at).toLocaleDateString(dateLocale, { day: "numeric", month: "long", year: "numeric" })}
                </p>
              </div>
            ))}
          </div>
        )}


        <div className="flex flex-col items-center gap-4 mt-10 mb-10 px-4 sm:flex-row sm:justify-center sm:gap-6">
          <button onClick={() => navigate("/info")}
            className="inline-flex items-center justify-center gap-2 font-serif font-medium rounded-2xl transition-all duration-200 active:scale-[0.97] hover:opacity-90 w-[85%] sm:w-auto sm:px-10 max-w-md py-4"
            style={{ fontSize: "17px", background: "white", color: "hsl(155, 35%, 15%)" }}>
            <Info className="w-5 h-5" />
            {t(tr.infoLink, lang)}
          </button>
          <button onClick={() => navigate("/")}
            className="inline-flex items-center justify-center gap-2 font-serif font-medium rounded-2xl transition-all duration-200 active:scale-[0.97] hover:opacity-90 w-[85%] sm:w-auto sm:px-10 max-w-md py-4"
            style={{ fontSize: "17px", background: "hsl(155, 35%, 15%)", color: "white", border: "1px solid hsla(42, 65%, 55%, 0.3)" }}>
            <Home className="w-5 h-5" />
            {lang === "de" ? "Zurück zur Startseite" : "Back to Home"}
          </button>
        </div>
      </main>

      <SessionDetailModal session={selectedSession} open={!!selectedSession} onOpenChange={(open) => { if (!open) setSelectedSession(null); }} />

      <AlertDialog open={!!deleteTarget} onOpenChange={(open) => { if (!open) setDeleteTarget(null); }}>
        <AlertDialogContent style={{ background: "hsl(155, 30%, 12%)", border: "1.5px solid hsla(42, 65%, 55%, 0.35)" }}>
          <AlertDialogHeader>
            <AlertDialogTitle className="font-serif text-white">{t(tr.deleteTitle, lang)}</AlertDialogTitle>
            <AlertDialogDescription className="font-serif text-white/60">{t(tr.deleteDesc, lang)}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="font-serif bg-transparent text-white/60 border-white/20 hover:bg-white/10 hover:text-white">{t(tr.cancel, lang)}</AlertDialogCancel>
            <AlertDialogAction className="font-serif bg-red-900/50 text-red-200 border border-red-700/50 hover:bg-red-900/80" onClick={() => deleteTarget && deleteSession(deleteTarget)}>
              {t(tr.delete, lang)}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <style>{`
        @keyframes galleryCardEnter {
          0% { opacity: 0; transform: translateY(24px) scale(0.95); filter: brightness(1.4); }
          50% { filter: brightness(1.15); }
          100% { opacity: 1; transform: translateY(0) scale(1); filter: brightness(1); }
        }
      `}</style>
    </div>
  );
};

export default Gallery;
