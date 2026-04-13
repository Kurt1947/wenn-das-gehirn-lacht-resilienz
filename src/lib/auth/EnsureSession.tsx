import { PropsWithChildren, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export function EnsureSession({ children }: PropsWithChildren) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;

    const ensureSession = async () => {
      const { data, error } = await supabase.auth.getSession();
      if (error) {
        console.error("Failed to read session", error);
      }

      if (!data.session) {
        const { error: signInError } = await supabase.auth.signInAnonymously();
        if (signInError) {
          console.error("Anonymous sign-in failed", signInError);
        }
      }

      if (mounted) setReady(true);
    };

    void ensureSession();

    return () => {
      mounted = false;
    };
  }, []);

  if (!ready) {
    return null;
  }

  return <>{children}</>;
}
