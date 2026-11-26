/**
 * Tells Bing (which powers ChatGPT search, Copilot and DuckDuckGo), Yandex and other
 * IndexNow search engines that pages have changed, so they re-crawl them quickly.
 *
 * Run after a deploy has gone live:   npm run indexnow
 * (Google doesn't use IndexNow. It reads the sitemap you submit in Google Search Console.)
 */
const SITE = 'https://www.reachforhelp.org.uk'
const KEY = 'e93ee8070552ab876a0d0ac148cb3c9b' // public by design; must match public/e93ee8070552ab876a0d0ac148cb3c9b.txt

const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text()
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
if (!urlList.length) throw new Error('No URLs found in the live sitemap')

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
})
console.log(`IndexNow: submitted ${urlList.length} URLs -> HTTP ${res.status} ${res.statusText}`)
if (res.status >= 400) console.log(await res.text())
