import { supabase } from "@/integrations/supabase/client";

const SESSION_IMAGES_BUCKET = "session-images";

function extractSessionImagePath(raw: string): string | null {
  if (!raw) return null;

  if (/^https?:\/\//i.test(raw)) {
    const marker = "/session-images/";
    const idx = raw.indexOf(marker);
    if (idx === -1) return null;

    const afterBucket = raw.slice(idx + marker.length);
    const [pathPart] = afterBucket.split("?");
    return decodeURIComponent(pathPart);
  }

  return raw;
}

export async function resolveSessionImageUrl(pathOrUrl: string | null): Promise<string | null> {
  if (!pathOrUrl) return null;

  const path = extractSessionImagePath(pathOrUrl);
  if (!path) {
    return pathOrUrl;
  }

  const { data, error } = await supabase
    .storage
    .from(SESSION_IMAGES_BUCKET)
    .createSignedUrl(path, 60 * 60);

  if (error) {
    console.warn("Could not sign image URL", error.message);
    return null;
  }

  return data.signedUrl;
}
