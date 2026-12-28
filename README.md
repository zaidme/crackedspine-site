# crackedspine.plucksoftware.com

Marketing site for Cracked Spine (Next.js, App Router, static).

    npm install
    npm run dev        # http://localhost:3000
    npm run build
    npm run buddies    # redraw public/buddies/*.svg from scripts/buddies.py

Pages: Home, Pricing, About, Support, Privacy, Terms. Prices and contact
details live in `lib/site.ts`; keep them in step with the app (VoiceAllowance,
PlusStore, AppLinks). Add `?still` to a URL to show every section without the
scroll-in animation (for screenshots).

Fraunces is bundled under the SIL Open Font License (app/fonts/OFL-Fraunces.txt).
