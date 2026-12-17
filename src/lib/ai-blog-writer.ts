/**
 * Kill switch for the automatic AI blog writer.
 *
 * When AI_BLOG_WRITER_ENABLED is not exactly "true", these crons no-op:
 *   - /api/cron/scan-news
 *   - /api/cron/publish-scheduled
 *
 * Existing published posts stay live. The blog_topics queue is untouched.
 * /api/cron/social-post is independent and is not gated by this flag.
 *
 * Re-enable: set AI_BLOG_WRITER_ENABLED=true in Vercel env and redeploy.
 */
export function isAiBlogWriterEnabled(): boolean {
  return process.env.AI_BLOG_WRITER_ENABLED === 'true'
}
