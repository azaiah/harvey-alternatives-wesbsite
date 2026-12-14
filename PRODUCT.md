# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static output) on Netlify. Plain CSS with tokens, small vanilla JS, Netlify Forms. Chosen by Claude and approved by Azaiah on 2026-12-10.

## Users

New and small Virginia business owners (LLCs, side businesses turning official, churches and nonprofits, contractors) in Richmond, Henrico and Hanover, plus anyone who needs a mobile notary or FD-258 fingerprinting quickly. Most arrive on a phone, often worried about a deadline or a lapsed registration, and want a real local person rather than an online filing mill.

## Product Purpose

Website for Harvey Alternatives LLC (Cory A. Harvey, Richmond VA). It must make Cory the most trusted, most premium local option and turn visitors into booked appointments and phone calls. Success is a booking or a call in three taps or fewer.

## Positioning

Cory Harvey keeps Richmond's small businesses organized, compliant and in good standing, so owners can focus on running the business. He is a real local person who shows up in person, explains things plainly, and has been a commissioned Virginia notary for about six years.

## Operating Context

Work is administrative: organizing records, filing assistance with the Virginia State Corporation Commission (SCC), compliance tracking, notarization, FD-258 ink fingerprinting and education. He works mobile across Richmond, Henrico and Hanover.

## Capabilities and Constraints

- Signature feature: Virginia LLC Good Standing Checker (formation month in, next $50 annual registration fee due date and automatic cancellation date out). Rules verified against scc.virginia.gov on 2026-12-10.
- Booking in three taps: service, time, name and phone (address only for mobile notary). Placeholder scheduler until Cory picks Cal.com or Calendly; Netlify Forms fallback.
- Compliance wording is non-negotiable; see CLAUDE.md Rule number one. The banned words appear only inside the required disclaimer.
- No BOI filing service. No online notarization until an electronic notary commission is confirmed (flag).
- Undecided, behind flags in `src/config/site.ts`: prices, street address, second phone, education details, loan signings, how prominent faith is, booking tool, domain.

## Brand Commitments

- Cory is the face of the brand; real portraits only, never AI-generated or altered.
- Deep navy, royal blue, white, restrained brass accent. Slogans: "Plan · Comply · Grow", "Your Partner in Building a Stronger Tomorrow".
- Buttons use plain words: "Book Cory", "Call Now", "Check My Due Date".
- No emoji. Calm, precise motion.

## Evidence on Hand

- Portrait cut-outs in `src/assets/cory/` (Facebook copies, about 1,400 px; originals requested; Cory to confirm which are untouched photographs).
- BBB rating A (not accredited); commissioned Virginia notary about six years; Sky's the Limit featured story.
- No client reviews yet: none may be invented.
- No clean logo file; the H mark is redrawn as SVG from the flyers.

## Product Principles

1. One screen, one job.
2. Say what Cory does and what he does not do, plainly.
3. Show the real person and the real rule, with its source.
4. Never promise an outcome the SCC or another agency controls.

## Accessibility & Inclusion

Body text at least 18 px on phones, tap targets at least 48 px, WCAG AA contrast, full keyboard use, `prefers-reduced-motion` respected.
