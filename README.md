# 🏟️ GameFinder

**Find where to watch any sports game, instantly.**
Free for all users · Monetized with Google AdSense · Powered by ESPN's public API.

---

## ✅ What's Built

- Real live game data from ESPN's free public API (NFL, NBA, MLB, NHL, College Football/Basketball, MLS, EPL)
- Live scores with auto-refresh every 60 seconds
- "Where to watch" modal for every game — shows streaming services and prices
- 7-day schedule with date tabs
- Search by team name
- Filter by league
- Google AdSense ad slots (leaderboard, in-feed, sidebar, bottom)
- Email alerts capture widget
- Mobile-responsive layout
- Fast — built on Next.js 14 with edge caching

---

## 🚀 Deploy to Vercel (FREE — 10 minutes)

### Step 1 — Create a free GitHub account
Go to https://github.com and sign up (free).

### Step 2 — Push this project to GitHub
```bash
# In this folder:
git init
git add .
git commit -m "initial commit"
# Create a new repo at https://github.com/new (name it: gamefinder)
# Then:
git remote add origin https://github.com/YOUR_USERNAME/gamefinder.git
git push -u origin main
```

### Step 3 — Deploy on Vercel
1. Go to https://vercel.com and sign up with your GitHub account (free)
2. Click **"Add New Project"**
3. Import your `gamefinder` GitHub repo
4. Vercel auto-detects Next.js — click **Deploy**
5. Your site is live in ~2 minutes at `https://gamefinder-xxx.vercel.app`

### Step 4 — Connect a custom domain (optional, ~$12/yr)
1. Buy a domain at https://namecheap.com (try `getgamefinder.com`, `gamefinder.app`, etc.)
2. In Vercel → your project → Settings → Domains → Add your domain
3. Follow Vercel's DNS instructions (takes ~10 min to propagate)

---

## 💰 Set Up Google AdSense (your revenue)

### Step 1 — Apply for AdSense
1. Go to https://adsense.google.com
2. Sign in with a Google account
3. Enter your website URL (your Vercel URL or custom domain)
4. Fill out your payment info
5. **Wait for approval** — usually 1–14 days. Google reviews your site content.

> 💡 Tip: AdSense requires your site to have real content and traffic. Once you have ~50+ daily visitors, approval is typically fast.

### Step 2 — Get your Publisher ID
After approval, go to AdSense → Account → Publisher ID.
It looks like: `ca-pub-1234567890123456`

### Step 3 — Create ad units
In AdSense → Ads → By ad unit:
- Create a **Leaderboard** (728×90 or Auto) → copy the Slot ID
- Create a **Rectangle** (300×250 or Auto) → copy the Slot ID
- Create a **Large rectangle** (336×280) → copy the Slot ID

### Step 4 — Add your IDs to Vercel
In Vercel → your project → Settings → Environment Variables:
```
NEXT_PUBLIC_ADSENSE_CLIENT   = ca-pub-1234567890123456
NEXT_PUBLIC_AD_SLOT_LEADERBOARD = 1234567890
NEXT_PUBLIC_AD_SLOT_INFEED      = 0987654321
NEXT_PUBLIC_AD_SLOT_BOTTOM      = 1122334455
NEXT_PUBLIC_AD_SLOT_SIDEBAR     = 5566778899
```

### Step 5 — Update ads.txt
Edit `public/ads.txt` and replace `YOUR_PUBLISHER_ID` with your numeric publisher ID (without `ca-pub-`):
```
google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0
```

### Step 6 — Redeploy
Push a commit or trigger a redeploy in Vercel. Ads will start showing within 24 hours.

---

## 💻 Local Development

```bash
npm install
npm run dev
# Open http://localhost:3000
```

---

## 📁 Project Structure

```
gamefinder/
├── src/
│   ├── app/
│   │   ├── api/games/route.ts    ← ESPN API proxy (server-side)
│   │   ├── page.tsx              ← Homepage
│   │   ├── layout.tsx            ← Root layout + AdSense script
│   │   └── globals.css
│   ├── components/
│   │   ├── GameCard.tsx          ← Individual game card + modal
│   │   ├── GamesFeed.tsx         ← Search, filter, auto-refresh feed
│   │   └── AdBanner.tsx          ← Google AdSense ad unit component
│   └── lib/
│       └── espn.ts               ← ESPN API fetching + data types
├── public/
│   ├── robots.txt
│   └── ads.txt                   ← Required by Google AdSense
├── .env.example                  ← Copy to .env.local for local dev
└── README.md
```

---

## 📈 Revenue Expectations

| Monthly Visitors | Est. Monthly Revenue |
|-----------------|---------------------|
| 1,000           | $2–8                |
| 10,000          | $20–80              |
| 50,000          | $100–400            |
| 100,000         | $200–800            |
| 500,000         | $1,000–4,000        |

Sports sites get CPMs of $2–8 (per 1,000 ad impressions). During NFL/NBA playoffs, CPMs spike higher.

---

## 🔧 Customization

### Add affiliate links
In `src/lib/espn.ts`, update the `BROADCAST_MAP` URLs with your affiliate links for ESPN+, Peacock, Prime, etc.
Affiliate programs: ESPN+ (Impact), Prime (Amazon Associates), Peacock (Impact), Paramount+ (Commission Junction).

### Add more leagues
In `src/lib/espn.ts`, add to `LEAGUE_CONFIG`:
```ts
wnba: { sport: 'basketball', league: 'wnba', label: 'WNBA', color: '#F5821F' },
```

### Email alerts
Connect the email input in `page.tsx` to a free service like Mailchimp, ConvertKit, or Resend.

---

## ⚠️ Important Notes

- The ESPN API is **unofficial and undocumented**. It powers ESPN.com itself and has been stable for years, but ESPN could change it without notice. For a production app at scale, consider paying for SportRadar or MySportsFeeds.
- Google AdSense requires your site to comply with their policies. Keep content family-friendly.
- ESPN data is for display purposes. Do not re-sell or redistribute the raw data.

---

Built with Next.js 14 · Tailwind CSS · ESPN Public API · Google AdSense
