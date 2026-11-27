# Emir One rebrand: PE deal sourcing for IT MSP platforms

**Date:** 2026-11-27
**Branch:** `rebrand/deal-sourcing`
**Status:** Audit approved ("remove everything, just keep the calendar"); booking approach picked ("do the best one").

## Intent

emirone.com stops being a cold-email agency site and becomes the credibility check for a
deal-sourcing firm. The reader is a PE associate or operating partner who clicked a link in a
deal-drop email and gives the site about 30 seconds. They need to see what Emir One does, what a
deal drop contains, who it is for, and how it is paid for, without marketing language.

## Business facts (the only facts the copy may use)

- Finds off-market add-on acquisitions for PE-backed IT MSP platforms. Also serves independent
  sponsors, search funds, family offices and lower-middle-market PE firms buying IT MSPs.
- Proof mechanism: the free deal drop, three real companies that fit the buyer's criteria
  (sector, geography, size, ownership).
- Paid service: a recurring flow of researched targets and owner introductions, flat monthly
  fee, no success fees, no fundraising work.
- Founder: Munawar Anjum Tanjim, based in Dhaka, working US hours, studied at UNSW.

## Hard rules

No invented proof (no clients yet). No prices. Never described as an M&A advisor, broker, banker
or investment bank, and never as representing buyers or sellers. Examples are labeled
illustrative and use fictional names. No mention of former employers. No implied US office. No
personal data in the repo, copy or commits.

## Decisions

| Area | Decision | Source |
|---|---|---|
| Scope | Delete all outbound pages, sections, the research hub, admin CMS, Supabase, the ethics section and the Sharia page | User |
| Conversion | One path: the Cal.com calendar (`cal.com/munawar-emirone/30min`) embedded on `/deal-drop`. The buy box is collected by Cal.com booking questions. No form, no database | User picked option 1 |
| Routes | `/`, `/about`, `/deal-drop`, `/privacy-policy`, `/terms-of-service`, NotFound for everything else | Brief |
| Redirects | Permanent redirects in `vercel.json`: `/book` to `/deal-drop` (the calendar moved there); every other removed public route to `/`. `/admin/*` falls through to NotFound | Claude's call |
| Sample deal drop | One fictional buyer and three companies under project codenames (Alder, Birch, Cedar), labeled "Illustrative example" on the sheet and in the note below it | Claude's call |
| Visual language | apple.com-like: off-white page, near-black ink, one green accent (existing brand green), Archivo (existing brand font, now self-hosted), pill buttons, 20px sheet radius, generous space, no stock imagery, no gradients | Brief + design-taste-frontend |
| Logo | Existing EMIR/one wave wordmark kept, recolored through tokens so it works in dark mode | Logo changes need explicit approval |
| Theme | Light and dark, following `prefers-color-scheme` | Brief |
| Motion | Subtle fade-up on scroll (IntersectionObserver), press feedback on buttons, reduced motion honored. Lenis smooth scroll and the hero animations removed | Claude's call |
| Dependencies | Remove packages only the deleted code used (Supabase, Radix/shadcn, TipTap, Recharts, Framer Motion, anime.js, Lenis, React Query and others) | Cleanup of the deletion |

## Home page order

1. Hero: off-market add-ons for IT MSP platforms; CTA "Get a free deal drop", secondary "See a sample".
2. How it works: you set the buy box, we send deal drops, we introduce you to owners.
3. What's in a deal drop: the illustrative sample sheet.
4. Who it's for.
5. Terms in one line: flat monthly fee, no success fees.
6. Call to action.

## Checks before shipping

`npm run build` and `npm run lint` pass. Every route loads in Playwright with no console errors.
Screens checked at 375, 820 and 1920 px in light and dark, tap targets at least 44 px.
web-design-guidelines review run. Screenshots of Home and `/deal-drop` at 375 and 1920 px shown
to the user before anything reaches production.

## Left to the owner

- Add booking questions in Cal.com: firm, sector, geography, revenue or EBITDA range, ownership,
  deal type. Set a minimum booking notice long enough to prepare the deal drop.
- Review the Cal.com event title and description, which may still describe the old service.
