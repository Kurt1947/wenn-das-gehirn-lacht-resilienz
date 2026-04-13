import { serve } from "https://deno.land/std@0.168.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const DEFAULT_ALLOWED_ORIGINS = [
  "http://localhost:8080",
  "http://127.0.0.1:8080",
  "capacitor://localhost",
  "ionic://localhost",
  "http://localhost",
  "https://localhost",
];

const MAX_FREITEXT_LENGTH = 500;
const MIN_SLIDER_VALUE = 0;
const MAX_SLIDER_VALUE = 100;
const RATE_LIMIT_MAX_REQUESTS = Number(Deno.env.get("IMAGE_RATE_LIMIT_MAX_REQUESTS") ?? "5");
const RATE_LIMIT_WINDOW_MINUTES = Number(Deno.env.get("IMAGE_RATE_LIMIT_WINDOW_MINUTES") ?? "10");
const IMAGE_DAILY_USER_LIMIT = Number(Deno.env.get("IMAGE_DAILY_USER_LIMIT") ?? "20");
const IMAGE_DAILY_GLOBAL_LIMIT = Number(Deno.env.get("IMAGE_DAILY_GLOBAL_LIMIT") ?? "500");
const IMAGE_GENERATION_ENABLED = (Deno.env.get("IMAGE_GENERATION_ENABLED") ?? "true").toLowerCase() === "true";
const AI_REQUEST_TIMEOUT_MS = Number(Deno.env.get("AI_REQUEST_TIMEOUT_MS") ?? "45000");

type SliderValues = {
  enge_weite: number;
  naehe_distanz: number;
  druck_freiheit: number;
  starre_bewegung: number;
  dunkel_licht: number;
};

type RequestPayload = {
  sliderValues: SliderValues;
  freitext: string;
  type: "momentbild" | "kraftort";
  momentbildPath: string | null;
  imageQuality?: "low" | "medium" | "high";
};

function parseAllowedOrigins(): Set<string> {
  const configured = (Deno.env.get("ALLOWED_ORIGINS") ?? "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
  // Always keep native app origins allowed, even when ALLOWED_ORIGINS is customized.
  return new Set([...DEFAULT_ALLOWED_ORIGINS, ...configured]);
}

function buildCorsHeaders(origin: string | null, allowedOrigins: Set<string>) {
  const wildcardAllowed = allowedOrigins.has("*");
  const allowOrigin = wildcardAllowed
    ? "*"
    : (origin && allowedOrigins.has(origin) ? origin : allowedOrigins.values().next().value);
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  origin: string | null,
  allowedOrigins: Set<string>,
) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...buildCorsHeaders(origin, allowedOrigins),
      "Content-Type": "application/json",
    },
  });
}

function isNumberInRange(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= MIN_SLIDER_VALUE && value <= MAX_SLIDER_VALUE;
}

function validatePayload(raw: unknown): RequestPayload {
  if (!raw || typeof raw !== "object") {
    throw new Error("Ungueltige Anfrage");
  }

  const source = raw as Record<string, unknown>;
  const sliderSource = source.sliderValues as Record<string, unknown> | undefined;
  if (!sliderSource) {
    throw new Error("sliderValues fehlt");
  }

  const sliderValues: SliderValues = {
    enge_weite: sliderSource.enge_weite as number,
    naehe_distanz: sliderSource.naehe_distanz as number,
    druck_freiheit: sliderSource.druck_freiheit as number,
    starre_bewegung: sliderSource.starre_bewegung as number,
    dunkel_licht: sliderSource.dunkel_licht as number,
  };

  const validSliders = Object.values(sliderValues).every(isNumberInRange);
  if (!validSliders) {
    throw new Error("sliderValues ungueltig");
  }

  const type = source.type;
  if (type !== "momentbild" && type !== "kraftort") {
    throw new Error("type ungueltig");
  }

  const freitextRaw = source.freitext;
  const freitext = typeof freitextRaw === "string" ? freitextRaw.trim() : "";
  if (freitext.length > MAX_FREITEXT_LENGTH) {
    throw new Error(`freitext zu lang (max ${MAX_FREITEXT_LENGTH})`);
  }

  const momentbildPathRaw = source.momentbildPath;
  const momentbildPath = typeof momentbildPathRaw === "string" && momentbildPathRaw.trim().length > 0
    ? momentbildPathRaw.trim()
    : null;

  const imageQualityRaw = source.imageQuality;
  const imageQuality = imageQualityRaw === "low" || imageQualityRaw === "medium" || imageQualityRaw === "high"
    ? imageQualityRaw
    : undefined;

  return { sliderValues, freitext, type, momentbildPath, imageQuality };
}

function extractClientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}

serve(async (req) => {
  const origin = req.headers.get("origin");
  const allowedOrigins = parseAllowedOrigins();
  const originAllowed = !origin || allowedOrigins.has(origin);

  if (!originAllowed) {
    return jsonResponse({ error: "Origin nicht erlaubt" }, 403, origin, allowedOrigins);
  }

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: buildCorsHeaders(origin, allowedOrigins) });
  }

  if (req.method !== "POST") {
    return jsonResponse({ error: "Method Not Allowed" }, 405, origin, allowedOrigins);
  }

  try {
    if (!IMAGE_GENERATION_ENABLED) {
      return jsonResponse(
        { error: "Bildgenerierung ist voruebergehend deaktiviert." },
        503,
        origin,
        allowedOrigins,
      );
    }

    const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY");
    if (!OPENAI_API_KEY) throw new Error("OPENAI_API_KEY not configured");
    const OPENAI_IMAGE_MODEL = Deno.env.get("OPENAI_IMAGE_MODEL") ?? "gpt-image-1";
    const OPENAI_IMAGE_SIZE = Deno.env.get("OPENAI_IMAGE_SIZE") ?? "1024x1024";
    const OPENAI_IMAGE_QUALITY = Deno.env.get("OPENAI_IMAGE_QUALITY") ?? "low";

    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
    const supabase = createClient(supabaseUrl, supabaseKey);

    const authHeader = req.headers.get("Authorization");
    const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;
    let userId: string | null = null;
    if (token) {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser(token);
      if (!userError && user) {
        userId = user.id;
      }
    }

    // Strictly require an authenticated user for all image-generation requests.
    if (!userId) {
      return jsonResponse({ error: "Nicht authentifiziert" }, 401, origin, allowedOrigins);
    }

    const payload = validatePayload(await req.json());
    const { sliderValues, freitext, type, momentbildPath, imageQuality } = payload;
    const effectiveImageQuality = imageQuality ?? OPENAI_IMAGE_QUALITY;

    // Rate limiting per authenticated user (if available)
    const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MINUTES * 60 * 1000).toISOString();
    const dayStart = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

    if (userId) {
      const { count: recentCount, error: rateErr } = await supabase
        .from("image_generation_events")
        .select("id", { head: true, count: "exact" })
        .eq("user_id", userId)
        .gte("created_at", windowStart);

      if (rateErr) throw rateErr;
      if ((recentCount ?? 0) >= RATE_LIMIT_MAX_REQUESTS) {
        return jsonResponse(
          { error: `Rate limit erreicht. Bitte warte ${RATE_LIMIT_WINDOW_MINUTES} Minuten.` },
          429,
          origin,
          allowedOrigins,
        );
      }

      const { count: dailyUserCount, error: dailyUserErr } = await supabase
        .from("image_generation_events")
        .select("id", { head: true, count: "exact" })
        .eq("user_id", userId)
        .gte("created_at", dayStart);
      if (dailyUserErr) throw dailyUserErr;
      if ((dailyUserCount ?? 0) >= IMAGE_DAILY_USER_LIMIT) {
        return jsonResponse(
          { error: "Tageslimit fuer Bildgenerierungen erreicht." },
          429,
          origin,
          allowedOrigins,
        );
      }
    }

    const { count: dailyGlobalCount, error: dailyGlobalErr } = await supabase
      .from("image_generation_events")
      .select("id", { head: true, count: "exact" })
      .gte("created_at", dayStart);
    if (dailyGlobalErr) throw dailyGlobalErr;
    if ((dailyGlobalCount ?? 0) >= IMAGE_DAILY_GLOBAL_LIMIT) {
      return jsonResponse(
        { error: "Globales Tageslimit erreicht. Bitte spaeter erneut versuchen." },
        429,
        origin,
        allowedOrigins,
      );
    }

    if (userId) {
      const { error: insertEventError } = await supabase
        .from("image_generation_events")
        .insert({
          user_id: userId,
          image_type: type,
          ip: extractClientIp(req),
        });
      if (insertEventError) throw insertEventError;
    }

    // For kraftort: query last used landscape to avoid repetition (scoped to authenticated user)
    let lastLandscape: string | null = null;
    if (type === "kraftort" && userId) {
      const { data: lastSession } = await supabase
        .from("sessions")
        .select("landscape_type")
        .eq("user_id", userId)
        .not("landscape_type", "is", null)
        .order("created_at", { ascending: false })
        .limit(1)
        .single();
      if (lastSession?.landscape_type) lastLandscape = lastSession.landscape_type;
    }

    // Build prompt based on slider values
    const { prompt, landscapeType } = buildPrompt(sliderValues, freitext, type, lastLandscape);

    // Generate image via OpenAI Images API (with retry + moderation fallback)
    let imageBase64: string | undefined;
    const maxAttempts = 3;
    const safetyTail = "Create a calm, non-violent, non-graphic, policy-safe image. No people. No text.";
    const promptCandidates = [
      `${prompt}\n\n${safetyTail}`,
      `${buildPrompt(sliderValues, "", type, lastLandscape).prompt}\n\n${safetyTail}`,
    ];

    for (let promptIndex = 0; promptIndex < promptCandidates.length; promptIndex++) {
      const currentPrompt = promptCandidates[promptIndex];

      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        let aiResponse: Response;
        try {
          aiResponse = await fetch("https://api.openai.com/v1/images/generations", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${OPENAI_API_KEY}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: OPENAI_IMAGE_MODEL,
              prompt: currentPrompt,
              size: OPENAI_IMAGE_SIZE,
              quality: effectiveImageQuality,
            }),
            signal: AbortSignal.timeout(AI_REQUEST_TIMEOUT_MS),
          });
        } catch (fetchErr) {
          if (fetchErr instanceof DOMException && fetchErr.name === "TimeoutError") {
            if (attempt === maxAttempts) {
              return jsonResponse(
                { error: "Zeitlimit bei Bildgenerierung erreicht. Bitte erneut versuchen." },
                504,
                origin,
                allowedOrigins,
              );
            }
            console.warn(`Attempt ${attempt}/${maxAttempts}: AI request timed out`);
            continue;
          }
          throw fetchErr;
        }

        if (!aiResponse.ok) {
          const status = aiResponse.status;
          if (status === 429) {
            return new Response(JSON.stringify({ error: "Zu viele Anfragen. Bitte warte einen Moment." }), {
              status: 429,
              headers: { ...buildCorsHeaders(origin, allowedOrigins), "Content-Type": "application/json" },
            });
          }
          const errorText = await aiResponse.text();
          const isModerationBlocked = status === 400 && errorText.toLowerCase().includes("moderation_blocked");
          if (isModerationBlocked) {
            console.warn(`OpenAI moderation blocked (candidate ${promptIndex + 1}, attempt ${attempt})`);
            break;
          }
          throw new Error(`OpenAI error ${status}: ${errorText}`);
        }

        const aiData = await aiResponse.json();
        imageBase64 = aiData?.data?.[0]?.b64_json;
        if (imageBase64) break;

        console.warn(`Attempt ${attempt}/${maxAttempts}: No image returned, retrying...`);
      }

      if (imageBase64) break;
    }

    if (!imageBase64) {
      throw new Error("Kein Bild generiert – bitte versuche es erneut");
    }

    // Upload to storage
    const base64Data = imageBase64.replace(/^data:image\/\w+;base64,/, "");
    const bytes = Uint8Array.from(atob(base64Data), (c) => c.charCodeAt(0));
    const folder = userId ?? "public";
    const fileName = `${folder}/${type}-${Date.now()}.png`;

    const { error: uploadError } = await supabase.storage
      .from("session-images")
      .upload(fileName, bytes, { contentType: "image/png", upsert: false });

    if (uploadError) throw uploadError;

    const { data: signedData, error: signedError } = await supabase.storage
      .from("session-images")
      .createSignedUrl(fileName, 60 * 60);
    if (signedError) throw signedError;

    const imageUrl = signedData.signedUrl;

    // If kraftort and momentbild path was provided, clean up old momentbild from storage.
    // Never trust client-provided absolute URLs.
    if (type === "kraftort" && momentbildPath && userId) {
      try {
        if (momentbildPath.startsWith(`${userId}/`)) {
          await supabase.storage.from("session-images").remove([momentbildPath]);
          console.log("Deleted momentbild:", momentbildPath);
        }
      } catch (delErr) {
        console.warn("Could not delete momentbild:", delErr);
      }
    }

    return jsonResponse(
      { imageUrl, imagePath: fileName, landscapeType: landscapeType || null },
      200,
      origin,
      allowedOrigins,
    );
  } catch (e) {
    console.error("generate-image error:", e);
    return jsonResponse(
      { error: e instanceof Error ? e.message : "Unbekannter Fehler" },
      500,
      origin,
      allowedOrigins,
    );
  }
});

function buildPrompt(
  sliders: SliderValues,
  freitext: string,
  type: RequestPayload["type"],
  lastLandscape?: string | null,
): { prompt: string; landscapeType?: string } {
  const { enge_weite, naehe_distanz, druck_freiheit, starre_bewegung, dunkel_licht } = sliders;

  // Compute an overall emotional intensity (0 = heavy/dark/stuck, 100 = light/free/moving)
  const intensity = (druck_freiheit + starre_bewegung + dunkel_licht) / 3;

  // Build rich, varied metaphorical qualities
  const qualities: string[] = [];

  // Enge ↔ Weite
  if (enge_weite < 30) qualities.push("claustrophobic, compressed texture, like stone pressing inward");
  else if (enge_weite < 70) qualities.push("transitional space, a threshold between confinement and openness");
  else qualities.push("vast, boundless horizon, an infinite expanse breathing freely");

  // Nähe ↔ Distanz
  if (naehe_distanz < 30) qualities.push("intensely intimate, uncomfortably close, every pore visible");
  else if (naehe_distanz < 70) qualities.push("middle distance, observing from a thoughtful remove");
  else qualities.push("far away, aerial perspective, detached and floating above");

  // Druck ↔ Freiheit
  if (druck_freiheit < 30) qualities.push("crushing weight, gravity doubled, underwater pressure");
  else if (druck_freiheit < 70) qualities.push("the moment before release, tension meeting possibility");
  else qualities.push("weightless, liberated, like a breath finally exhaled after years");

  // Starre ↔ Bewegung
  if (starre_bewegung < 30) qualities.push("frozen solid, crystallized, time stopped mid-motion");
  else if (starre_bewegung < 70) qualities.push("slow thaw, first cracks appearing, something beginning to shift");
  else qualities.push("fluid motion, dancing energy, everything in graceful flow");

  // Dunkel ↔ Licht
  if (dunkel_licht < 30) qualities.push("deep shadow, charcoal darkness, barely visible forms");
  else if (dunkel_licht < 70) qualities.push("twilight ambiguity, the liminal glow between night and dawn");
  else qualities.push("radiant golden light, luminous warmth, every surface glowing");

  // Choose a varied metaphor based on intensity
  let metaphor: string;
  if (intensity < 25) {
    const heavyMetaphors = [
      "a deep-frozen lake with dark fractures beneath the surface ice",
      "corroded iron lattice overgrown with blackened moss",
      "a massive stone wall in cold rain, no opening in sight",
      "petrified wood in a sunless cavern",
    ];
    metaphor = heavyMetaphors[Math.floor(Math.random() * heavyMetaphors.length)];
  } else if (intensity < 50) {
    const transitionMetaphors = [
      "ice slowly melting, revealing dark water underneath",
      "a narrow path through dense fog, shapes barely visible ahead",
      "sand slipping through fingers, grain by grain",
      "a cocoon with the first hairline crack of light",
    ];
    metaphor = transitionMetaphors[Math.floor(Math.random() * transitionMetaphors.length)];
  } else if (intensity < 75) {
    const emergingMetaphors = [
      "morning mist dissolving over a still river",
      "the first green shoot breaking through scorched earth",
      "rain on warm stone, steam rising in soft curls",
      "light filtering through a canopy of translucent leaves",
    ];
    metaphor = emergingMetaphors[Math.floor(Math.random() * emergingMetaphors.length)];
  } else {
    const lightMetaphors = [
      "dancing light reflections on gently moving water",
      "a single feather carried by warm wind across golden fields",
      "a desert flower blooming in impossible radiance",
      "sunlight breaking through clouds in cathedral rays",
    ];
    metaphor = lightMetaphors[Math.floor(Math.random() * lightMetaphors.length)];
  }

  // Color palette direction
  let colorDirective: string;
  if (intensity < 30) {
    colorDirective = "Color palette: deep anthracite, cold slate blue, muted charcoal, touches of dark rust. No warmth.";
  } else if (intensity < 60) {
    colorDirective = "Color palette: transitional tones—warm greys meeting amber, muted copper, hints of emerging gold through darkness.";
  } else {
    colorDirective = "Color palette: luminous gold, warm ivory, soft amber, radiant white. Rich and alive.";
  }

  if (type === "kraftort") {
    const landscapes = [
      {
        name: "flower meadow",
        scene: "A lush green meadow filled with colorful wildflowers — poppies, cornflowers, daisies, lavender, buttercups. Fine golden pollen dust shimmers on the grass. A gentle breeze moves the flowers.",
        bg: "Distant rolling hills under a warm sky with soft clouds."
      },
      {
        name: "sandy beach",
        scene: "A wide sandy beach with fine golden sand, gentle turquoise waves lapping at the shore. Scattered smooth stones and small shells. Footprints leading toward the water.",
        bg: "Endless ocean meeting a clear sky at the horizon. Soft golden light from a low sun."
      },
      {
        name: "coastal landscape",
        scene: "A dramatic yet peaceful coastline with rocky cliffs and calm water below. Wild grasses and coastal flowers grow at the cliff edge. Spray from gentle waves catching the light.",
        bg: "Open sea stretching to the horizon, scattered clouds painted in warm tones."
      },
      {
        name: "mountain landscape",
        scene: "A mountain path winding through alpine meadows with distant snow-capped peaks. Small mountain flowers dotting the trail. Fresh clear air and vast open views.",
        bg: "Layered mountain ridges fading into atmospheric haze under a vast sky."
      },
      {
        name: "forest clearing",
        scene: "A sunlit clearing in a dense old-growth forest. Warm light filtering through the canopy in golden rays. Soft moss covering the ground, ferns unfurling at the edges.",
        bg: "Tall ancient trees forming a natural cathedral, dappled light dancing on the forest floor."
      },
      {
        name: "lakeside",
        scene: "A peaceful lakeside with crystal-clear still water reflecting the sky perfectly. Smooth pebbles at the shore, reeds swaying gently. A wooden dock extending into the calm water.",
        bg: "Forested hills surrounding the lake, mirrored in the glassy surface. Soft morning mist rising."
      },
      {
        name: "garden landscape",
        scene: "A beautiful naturalistic garden with winding stone paths, flowering shrubs, and old roses climbing a weathered wall. Butterflies and warm fragrant air.",
        bg: "Mature trees providing gentle shade, sunlight filtering through leaves onto a mossy stone bench."
      },
      {
        name: "open plains",
        scene: "A vast open landscape with golden grass stretching to the horizon. A single majestic tree standing in the distance. Wind creating waves in the tall grass.",
        bg: "Enormous sky with dramatic cloud formations lit from below by warm golden-hour light."
      },
    ];

    // Filter out last used landscape to avoid repetition
    const available = lastLandscape
      ? landscapes.filter(l => l.name !== lastLandscape)
      : landscapes;
    const chosen = available[Math.floor(Math.random() * available.length)];

    return { prompt: `Generate a high-resolution Kraftbild (power image) — a warm, healing natural landscape.

Landscape type: ${chosen.name}.
Scene: ${chosen.scene}
Background: ${chosen.bg}

Atmosphere: Quiet, comforting, deeply peaceful — a place people long for. The air feels warm and still. Everything radiates gentle healing energy and natural beauty.

${freitext ? `The person described their inner state as: "${freitext}". This landscape represents the healing counterimage — a place of deep comfort and renewal.` : ""}

Style: Realistic nature photography with soft, warm light. Natural harmonious colors. No fantasy elements, no surreal elements, no abstract art. Think National Geographic landscape photography at golden hour.

Perspective: Use a natural, immersive perspective — as if the viewer is standing in this place. Vary between path views, panoramic vistas, shoreline views, or intimate clearings.

IMPORTANT: Make this feel like a unique, specific place — not a generic postcard. Add subtle natural details that make it feel alive and real.
Ultra high resolution. Do NOT include any text, words, letters, or watermarks.`, landscapeType: chosen.name };
  }

  return { prompt: `Generate an emotionally evocative image representing a person's inner state.
Core visual metaphor: ${metaphor}.
Emotional texture: ${qualities.join(". ")}.
${freitext ? `The person describes their state as: "${freitext}".` : ""}
${colorDirective}
Style: High-end artistic photography crossed with abstract expressionism. 
Think Gerhard Richter's blurred realism, not generic AI landscapes.
The image should feel like an emotional texture—associative, open to interpretation.
Avoid clichéd imagery (no tunnels with light, no generic sunsets, no obvious symbols).
Ultra high resolution. Do NOT include any text, words, letters, or watermarks.` };
}
