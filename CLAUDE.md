# Harvey Alternatives LLC: read this first

Website for **Cory A. Harvey**, Richmond VA: business administrative and compliance support, mobile notary, fingerprinting, and education. Built by Couture House. This is the first site; a full brand revamp comes later.

**Before building anything, read:**
- `../01 Planning/00-Research-Brief.md`: who Cory is, his pivot, services, compliance guardrails, design direction, open questions.
- `../02 Photos/PHOTO-GUIDE.md` and the photos in `../02 Photos/`.

---

## Rule number one: compliance wording (non-negotiable)
- **Never use the words "legal", "law", "paralegal", "attorney" or "lawyer"** to describe what Cory does, anywhere: copy, headings, meta tags, alt text, schema, URLs, file names shown to users. The only allowed use is the disclaimer itself. (11 U.S.C. § 110(f): bankruptcy petition preparers may not advertise with the word "legal"; a preparer was fined for advertising as "Legal Alternatives".)
- Describe the work as administrative support, organization, filing assistance, compliance tracking, notarization, fingerprinting and education. Never "draft", "prepare wills", "legal documents" or "legal forms".
- Footer, every service page and the booking form carry this line: "Harvey Alternatives LLC is not a law firm. Cory Harvey is not an attorney and does not give legal advice or represent clients in court."
- Never "notario" or "notario publico". Don't offer online notarization until Cory confirms a Virginia electronic notary commission (keep it behind a flag).
- **No BOI/BOFI filing service**: U.S. companies are exempt (FinCEN final rule effective Aug 14, 2026).
- Any service marked "to confirm" in the brief stays behind a config flag, easy to switch on or off.

## Rule number two: it must be dead simple and convert
- One screen, one job. Big buttons with plain words: "Book Cory", "Call Now", "Check My Due Date".
- Book in **3 taps or fewer**: service tile → time → name and phone (address only for mobile notary).
- Click-to-call and a sticky "Book Cory" button on mobile.
- Body text at least 18 px on phones; tap targets at least 48 px.
- Test every flow with Playwright at 390 px wide before calling it done.

## The signature feature: Virginia LLC Good Standing Checker
- Input: the month the LLC was formed (one dropdown). Output: next annual registration fee due date ($50, due the last day of the anniversary month), and the automatic cancellation date if unpaid (the last day of the third month after the due date). Then a "Behind? Book a catch-up session" CTA and an optional "Email me before my due date" signup.
- Verify both rules against scc.virginia.gov at build time and show the source link under the tool. Add a line saying this is general information from the SCC, not advice.

## Design
- **Cory is the face of the brand.** Large, high-quality portraits of him throughout: hero, Meet Cory, CTA bands. Never AI-generate or alter his face. Cut out his portraits cleanly from the flyer backgrounds; ask for originals where quality is too low.
- Palette: deep navy and royal blue from his current brand, white, plus a restrained brass or gold accent for an executive, premium feel. Keep his slogans: "Plan · Comply · Grow", "Your Partner in Building a Stronger Tomorrow".
- Scroll-driven motion that fits the brand: papers settling into a neat stack, a checklist ticking itself off, a calendar flipping to a due date, a notary seal stamping. Calm and precise. Respect `prefers-reduced-motion`.
- Custom scrollbar in navy and gold. No emoji; a professional icon set.
- Pages: Home, Services (one page per service), Good Standing Checker, Meet Cory, Guides (plain-English articles), Book, Contact. Schema: LocalBusiness/ProfessionalService with Richmond, Henrico and Hanover as the service area (no "Legal" types).

## Delivery
- Static site on Netlify (Azaiah deploys); repo on GitHub (Azaiah00).
- Images: his own photos first. Any supporting imagery (Richmond skyline, desks, documents) generated with Gemini Nano Banana 3, never showing a fake "Cory".
