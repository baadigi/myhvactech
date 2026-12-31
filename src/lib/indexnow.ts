// IndexNow — instantly notify Bing, Yandex, Naver (and others) of new/updated
// URLs. Key is published at https://<host>/<key>.txt (public by design).
// Does NOT affect Google (Google doesn't use IndexNow).

import { SITE_URL } from '@/lib/constants'

const INDEXNOW_KEY = 'abd1c1117a6d5f775cb0754f0dc01856'
// Must match the host of the submitted URLs (www), or IndexNow can reject them.
const HOST = new URL(SITE_URL).host

// Fire-and-forget: never throw, so a failed ping can't break a publish flow.
export async function submitToIndexNow(urls: string[]): Promise<void> {
  if (!urls.length) return
  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: HOST,
        key: INDEXNOW_KEY,
        keyLocation: `https://${HOST}/${INDEXNOW_KEY}.txt`,
        urlList: urls,
      }),
    })
    if (!res.ok) {
      console.error('IndexNow non-OK:', res.status, (await res.text()).slice(0, 200))
    }
  } catch (err) {
    console.error('IndexNow submit failed:', err)
  }
}
