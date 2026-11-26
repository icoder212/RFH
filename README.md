# Reach For Help

A free, independent website helping people across the UK through hard times, from everyday living costs to student life. People can ask for help, refer someone they're worried about, or offer to help (anonymously if they prefer).

Built with React 19, TypeScript, Vite and Tailwind CSS. No cookies, no tracking, fonts self-hosted.

---

## Run it on your computer

```bash
npm install
npm run dev        # opens at http://localhost:5173
```

Other commands:

```bash
npm run build      # makes the live website in the dist/ folder
npm run preview    # preview the built site
npm run typecheck  # check the code for mistakes
```

---

## Before you go live: checklist

### 1. Your details (`src/config/site.ts`)
- [ ] `name`: brand name (currently "Reach For Help")
- [ ] `founder.name` / `founder.firstName`: your name as you want it shown (a first name is fine)
- [x] `email`: hello@kushchheda.com. Turn on two-step sign-in for this inbox.
- [ ] `responseTime`: be realistic. Under-promise, over-deliver.
- [ ] `legal.jurisdiction`: change if you live in Scotland or Northern Ireland

### 2. Your story (`src/pages/About.tsx`)
- [ ] Replace the founder story with your own words. A real story builds trust more than anything else.
- [ ] Optional: add a real photo of yourself in place of the initial circle.

### 3. Contact form
> **Right now the form is switched off.** help@ is a forwarding address, so the Contact page asks people to email help@reachforhelp.org.uk instead. It offers one-click email buttons with prompts, and a "Copy address" button.
>
> **To switch the form on later:** buy email hosting, create the `website@` mailbox, add `SMTP_USER` and `SMTP_PASS` in Vercel (steps below), then set `mailboxReady: true` in `src/config/site.ts` and push.
>
> Turning it on also restores the promise "I'll only ever contact you from help@reachforhelp.org.uk". For now the site only promises to reply to messages people send first, because a forwarding address can't send email.

Messages are sent by the website's own server function (`api/contact.js`, running on Vercel in London) through a dedicated IONOS mailbox, **website@reachforhelp.org.uk**, to **help@reachforhelp.org.uk**. help@ is a forwarding address, which is fine for receiving, but it can't send because forwarders have no password. There's no third-party form service and no submission limit.

**One-time setup**
1. In IONOS, go to **Email → Create email address**, choose a **mailbox** (not forwarding), name it `website`, and set a strong password.
2. In Vercel, go to **Settings → Environment Variables**, add these, then **Redeploy**:

| Name | Value |
|---|---|
| `SMTP_USER` | `website@reachforhelp.org.uk` (the mailbox that sends) |
| `SMTP_PASS` | that mailbox's password (tick **Sensitive**) |

Nobody needs to read the website@ mailbox. It only sends. Your domain's SPF, DKIM and DMARC records are already set up for IONOS, so these emails pass spam checks, including after forwarding.

Optional: `CONTACT_TO` (where messages arrive, default help@reachforhelp.org.uk), `SMTP_HOST` (default `smtp.ionos.co.uk`), `SMTP_PORT` (default `587`).

Until these are set, the form falls back to opening the visitor's email app, so nothing is lost.

**Built-in protection:** spam traps (a hidden field, and a check for forms filled in under 3 seconds), only accepting messages sent from this website, a limit of 5 messages per 10 minutes per visitor, checks on every field, and header-injection protection.

**Safety by design:** the visitor never receives an automatic email, in case someone else reads their inbox. If they said it isn't safe to leave a voicemail or text, the email you receive starts with a clear warning.

**Testing on your computer:** copy `.env.example` to `.env.local`, add your password, and run `npm run dev`. `.env.local` is ignored by git, so it's never uploaded.

### 4. Legal and safeguarding (please read)
This site was written to be careful and honest, but **it isn't legal advice**. Before launch:

- [ ] **ICO data protection fee.** You're handling personal (and sometimes sensitive) information, so you may need to pay the ICO fee, or you may be exempt. Take the 2-minute self-assessment at [ico.org.uk/fee](https://ico.org.uk/for-organisations/data-protection-fee/self-assessment/).
- [ ] **Never call it a charity.** It isn't registered, and it's an offence to claim otherwise. If you later want to accept donations or grow, look into registering a charity or CIO.
- [ ] **Don't accept money.** The site promises this in several places. If that changes, update the site *and* get advice on fundraising rules first.
- [ ] **Safeguarding.** Write a short safeguarding policy for yourself: what you'll do if someone is at risk, who you'll call, and how you record concerns. The NCVO and your local council's safeguarding board have free templates.
- [ ] **Helpers.** Meet every helper before matching them. For anyone visiting people or helping one-to-one, ask them to get a **basic DBS check** (they can apply themselves on GOV.UK). See the certificate, but don't keep a copy. Just note the date it was checked.
- [ ] **Insurance.** If helpers will meet people in person, consider volunteer or public liability insurance.
- [ ] **Advice limits.** Don't give immigration advice (it's a criminal offence unless you're regulated) or regulated debt advice. Signpost to the free services in the directory instead.
- [ ] **Keep records safe and short-lived.** Delete messages after 12 months (as the privacy notice says). Don't keep notes in shared or unsecured places.

### 5. Hosting
- [ ] Deploy (see below) and connect your domain.
- [ ] Check the site works on your phone, and test the contact form end to end.

---

## Search engines and AI assistants

Every page is **pre-built as complete HTML** when the site deploys (`scripts/prerender.mjs`). Google, Bing and AI assistants such as ChatGPT, Claude, Perplexity and Copilot can read every word, even the ones that don't run JavaScript. Visitors still get the fast, interactive site.

Each build automatically creates:
- a unique title, description, share image and canonical link for every page
- **structured data** (schema.org): the Organization and WebSite on the home page, and BlogPosting plus breadcrumbs on every guide
- `sitemap.xml`, including every blog post
- `robots.txt`, which welcomes all search engines and names the AI crawlers explicitly
- `llms.txt` and `llms-full.txt`, plain summaries written for AI assistants
- a proper **404** for pages that don't exist

**After publishing new or updated pages,** run `npm run indexnow`. It tells Bing (which powers ChatGPT search, Copilot and DuckDuckGo) and other IndexNow engines straight away.

**One-time setup, done by you:**
1. **Google Search Console** at [search.google.com/search-console](https://search.google.com/search-console): add the **Domain** property `reachforhelp.org.uk`, then verify it by adding the TXT record Google gives you in IONOS (**Domains & SSL → DNS**). Then go to **Sitemaps** and submit `sitemap.xml`.
2. **Bing Webmaster Tools** at [bing.com/webmasters](https://www.bing.com/webmasters): choose **Import from Google Search Console**. This also covers ChatGPT search, Copilot and DuckDuckGo.



1. Copy `src/content/blog/_template.md` and rename it, e.g. `help-with-water-bills.md`. The file name becomes the address: `/blog/help-with-water-bills`.
2. Fill in the details between the `---` lines at the top (title, excerpt, date, category).
3. Write your post in Markdown below.
4. `draft: true` hides it from the live site. Remove that line to publish.
5. Add `updated: YYYY-MM-DD` whenever you review a post. Readers see "Last reviewed".

The sitemap updates automatically every time you build.

**Always check every phone number and link on the official website before publishing.**

---

## Photos

Photos live in `src/assets/photos` and are listed in `src/data/photos.ts`, along with their alt text and photographer credit. They're free stock photos from [Unsplash](https://unsplash.com/license) and are hosted on your own site, so no third-party tracking.

The people in them are models. The Terms page says they aren't connected to Reach For Help, and credits the photographers automatically.

To add or swap a photo:
1. Choose a photo marked **"Free to use under the Unsplash License"**. Avoid **Unsplash+**, which is paid.
2. Avoid photos with visible logos or charity names, or that show people in a negative or vulnerable light.
3. Save it as `.webp`, ideally under 200 KB, in `src/assets/photos`.
4. Add it to `src/data/photos.ts` with a clear `alt` description and the photographer's name and link.

The best photo of all would be **a real photo of you** on the About page. People trust a face.

---

## Keeping the support directory accurate

Helplines live in `src/data/resources.ts`. Services close, change numbers and change hours. In 2025–26 alone, Papyrus HOPELINE247 closed, the Nightline Association closed, The Mix's phone line closed, and Action Fraud became Report Fraud.

- [ ] **Every 3 months**, check each entry against the organisation's website, then update `RESOURCES_LAST_CHECKED`.
- [ ] Also check the numbers in the blog posts and in `src/components/UrgentHelp.tsx`.

---

## Deploying (Vercel)

The site is connected to GitHub, and every push to `main` deploys automatically.

**First-time setup**
1. Sign in at [vercel.com](https://vercel.com) with GitHub, click **Add New… → Project**, and import the `RFH` repository.
2. Vercel detects **Vite** automatically (build command `npm run build`, output folder `dist`). Click **Deploy**.
3. In the project, open **Settings → Domains**, add `kushchheda.com`, and follow the DNS instructions Vercel shows at your domain registrar. Choose the plain domain (no `www`) as the main one and let `www` redirect to it.
4. Once the domain shows **Valid**, go to **Deployments → ⋯ → Redeploy** once, so the sitemap uses your domain.

You don't need to set `VITE_SITE_URL` on Vercel: the build picks up your production domain automatically. You *will* need `VITE_CONTACT_ENDPOINT` once the contact form is connected (**Settings → Environment Variables**, then redeploy).

`vercel.json` already handles page routing and security headers. Netlify and Cloudflare Pages also work, using `public/_redirects` and `public/_headers`.

---

## Where things are

```
src/
  config/site.ts          ← your name, email, brand settings (start here)
  config/navigation.ts    ← menu links
  data/content.ts         ← "what I can help with", promises, steps
  data/resources.ts       ← UK support directory (keep up to date!)
  content/blog/*.md       ← blog posts
  pages/                  ← one file per page
  pages/legal/            ← privacy, terms, cookies, accessibility
  components/             ← reusable building blocks
  index.css               ← colours, fonts and design tokens
```

### Trust and safety features built in
- **"Leave this site" button** on every page, plus a **Shift × 3** shortcut, for anyone who may be at risk if someone sees their screen
- Crisis numbers (999, Samaritans, Shout, NHS 111) at the top of every page
- Contact form asks whether it's **safe to leave a message**, and when it's safe to call
- Error messages people can follow, keyboard and screen reader support, and reduced-motion support
- No cookies, analytics or third-party scripts; self-hosted fonts; security headers
- Spam protection on the form (hidden honeypot field)
