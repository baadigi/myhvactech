import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/supabase/admin'
import { TRADE_KEY } from '@/lib/trade-scope'
import { pickSubject, imagePrompt, generateAndStoreImage } from '@/lib/blog-images'

// Fill missing hero covers on published posts. Never touches body HTML and never
// overwrites an existing cover_image_url.
export const maxDuration = 300
export const dynamic = 'force-dynamic'

const BATCH_LIMIT = 3

// Vercel Cron sends `Authorization: Bearer $CRON_SECRET` when CRON_SECRET is set.
function validateCron(request: NextRequest): boolean {
  const cronSecret = process.env.CRON_SECRET
  const authHeader = request.headers.get('authorization')
  if (cronSecret && authHeader === `Bearer ${cronSecret}`) return true
  return false
}

export async function GET(request: NextRequest) {
  if (!validateCron(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  if (!process.env.GOOGLE_AI_API_KEY) {
    console.error('[backfill-covers] GOOGLE_AI_API_KEY is not set — exiting without generating covers')
    return NextResponse.json(
      { error: 'GOOGLE_AI_API_KEY not configured', filled: 0 },
      { status: 500 }
    )
  }

  try {
    const db = createAdminClient()

    // Only published HVAC posts that still lack a cover. Cap at 3 per run.
    const { data: posts, error } = await db
      .from('blog_posts')
      .select('id, slug, title')
      .eq('trade', TRADE_KEY)
      .eq('status', 'published')
      .is('cover_image_url', null)
      .order('published_at', { ascending: true })
      .limit(BATCH_LIMIT)

    if (error) {
      console.error('[backfill-covers] fetch error:', error)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    if (!posts?.length) {
      return NextResponse.json({ success: true, filled: 0, message: 'No published posts missing covers' })
    }

    const results: { slug: string; status: string; cover_image_url?: string }[] = []

    for (const post of posts) {
      try {
        // Stored as auto/<slug>-cover.webp (Gemini → Sharp WebP ~200 KB).
        const url = await generateAndStoreImage(
          db,
          imagePrompt(pickSubject(post.slug, 0), post.title),
          `auto/${post.slug}-cover.webp`,
          '1536x1024'
        )

        if (!url) {
          results.push({ slug: post.slug, status: 'image_failed' })
          continue
        }

        // Re-check null so we never replace a cover that landed between select and update.
        const { data: updated, error: upErr } = await db
          .from('blog_posts')
          .update({ cover_image_url: url, updated_at: new Date().toISOString() })
          .eq('id', post.id)
          .eq('trade', TRADE_KEY)
          .is('cover_image_url', null)
          .select('id')
          .maybeSingle()

        if (upErr) {
          results.push({ slug: post.slug, status: `error: ${upErr.message}` })
        } else if (!updated) {
          results.push({ slug: post.slug, status: 'skipped_existing_cover' })
        } else {
          results.push({ slug: post.slug, status: 'updated', cover_image_url: url })
        }
      } catch (err) {
        results.push({
          slug: post.slug,
          status: `error: ${err instanceof Error ? err.message : 'failed'}`,
        })
      }
    }

    const filled = results.filter((r) => r.status === 'updated').length
    return NextResponse.json({
      success: true,
      filled,
      batch: posts.length,
      results,
    })
  } catch (err) {
    console.error('[backfill-covers] error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
