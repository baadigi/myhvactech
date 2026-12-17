import sharp from 'sharp'
import { createAdminClient } from '@/lib/supabase/admin'

type AdminDb = ReturnType<typeof createAdminClient>

// Photoreal subjects rotated so blog images stay varied (no fabricated charts/data).
export const HVAC_IMAGE_SUBJECTS = [
  'a row of rooftop packaged HVAC units (RTUs) on a flat commercial building roof under a clear sky',
  'the interior of a commercial mechanical room with large water-cooled chillers and insulated piping',
  'a building automation system control panel and smart HVAC controls in a modern commercial building',
  'large commercial air handling units and sheet-metal ductwork in a mechanical penthouse',
  'a commercial office tower exterior with visible rooftop HVAC equipment, daytime',
  'a commercial HVAC service technician in PPE inspecting rooftop condenser units',
  'a bank of outdoor VRF/VRV condensing units mounted beside a modern commercial building',
  'a large rooftop cooling tower at a commercial facility, late afternoon light',
  'a commercial boiler room with industrial gas boilers and insulated piping',
  'a technician using refrigerant gauges to service a commercial rooftop unit',
  'ceiling-mounted ductwork and VAV boxes above an open commercial office ceiling',
  'rooftop HVAC units on a big-box retail store at dusk with warm sky',
]

// Deterministic per-post subject pick so each article gets a different hero image
// (was: every cover used one identical prompt → all posts looked the same).
function hashStr(s: string): number {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (Math.imul(h, 31) + s.charCodeAt(i)) | 0
  return Math.abs(h)
}

export function pickSubject(slug: string, offset: number): string {
  return HVAC_IMAGE_SUBJECTS[(hashStr(slug) + offset) % HVAC_IMAGE_SUBJECTS.length]
}

export function imagePrompt(subject: string, title: string): string {
  return `Professional, photorealistic editorial photograph of ${subject}. Context: a commercial HVAC article titled "${title}" for property and facility managers. Bright, well-lit, sharp, realistic. No text, no words, no logos, no watermarks, no charts or graphs, no recognizable faces. Wide 3:2 landscape composition.`
}

const MAX_WEBP_BYTES = 200 * 1024

/** Resize + encode WebP, stepping quality down until under ~200 KB. */
async function toCompressedWebp(
  input: Buffer,
  width: number,
  height: number
): Promise<Buffer> {
  let quality = 80
  let out = await sharp(input)
    .resize(width, height, { fit: 'cover' })
    .webp({ quality })
    .toBuffer()

  while (out.length > MAX_WEBP_BYTES && quality > 40) {
    quality -= 10
    out = await sharp(input)
      .resize(width, height, { fit: 'cover' })
      .webp({ quality })
      .toBuffer()
  }
  return out
}

/**
 * Generate one image via Google Gemini (Nano Banana 3), compress to WebP
 * (~200 KB), store in the public `blog-images` bucket, return its public URL.
 * Returns null on any failure so callers can degrade gracefully.
 *
 * `size` only controls the Sharp resize target (Gemini aspect is prompt-driven).
 */
export async function generateAndStoreImage(
  db: AdminDb,
  prompt: string,
  path: string,
  size: '1536x1024' | '1024x1024' | '1024x1536' = '1536x1024'
): Promise<string | null> {
  const apiKey = process.env.GOOGLE_AI_API_KEY
  if (!apiKey) {
    console.error('[blog-images] GOOGLE_AI_API_KEY is not set — skipping image generation')
    return null
  }

  const [w, h] = size.split('x').map(Number) as [number, number]
  const webpPath = path.replace(/\.[a-z0-9]+$/i, '.webp')

  try {
    const res = await fetch(
      'https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent',
      {
        method: 'POST',
        headers: { 'x-goog-api-key': apiKey, 'Content-Type': 'application/json' },
        signal: AbortSignal.timeout(60_000),
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseModalities: ['TEXT', 'IMAGE'] },
        }),
      }
    )

    if (!res.ok) {
      console.error('Image generation failed:', res.status, (await res.text()).slice(0, 300))
      return null
    }

    const data = await res.json()
    const parts: { inlineData?: { mimeType?: string; data: string } }[] =
      data?.candidates?.[0]?.content?.parts ?? []
    const img = parts.find((p) => p.inlineData)?.inlineData
    if (!img?.data) {
      console.error('Image generation returned no image:', JSON.stringify(data).slice(0, 300))
      return null
    }

    const raw = Buffer.from(img.data, 'base64')
    const buffer = await toCompressedWebp(raw, w, h)

    const { error: upErr } = await db.storage
      .from('blog-images')
      .upload(webpPath, buffer, { contentType: 'image/webp', upsert: true })

    if (upErr) {
      console.error('Image upload failed:', upErr)
      return null
    }

    const { data: pub } = db.storage.from('blog-images').getPublicUrl(webpPath)
    return pub?.publicUrl || null
  } catch (err) {
    console.error('Image step error:', err)
    return null
  }
}
