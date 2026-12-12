# Silicon Valley Buildathon — Submission Copy

- **Hackathon:** Silicon Valley Buildathon (Devpost), $500
- **Official deadline:** 2026-12-16 13:45 JST · **Internal deadline (official − 3d):** 2026-12-13 13:45 JST
- **Eligibility:** students only, all countries except standard exceptions (verified)
- **Judging:** execution, originality, value to users, demo showing testing/iteration
- **Status:** built, tested, deployed, repo public. Remaining: Join + project creation + submit on Devpost (needs Matsumoto's Devpost session via main chat).

## Title

Deadline Minus Three

## Tagline

The real deadline is three days early. A deadline radar that tracks submission state, not just dates.

## Inspiration

On 2026-12-11, a hackathon entry of mine expired unsubmitted. The submission
package was completely ready — description written, public repo published,
screenshots prepared. What never happened was the unglamorous part: signing
in and confirming the registration/join step. Nobody flagged it, because
every tracker we had treated the official deadline as the deadline, and
"package ready" felt like "done." On deadline day I was away from my PC,
couldn't complete the sign-in, and the entry died silently.

That same day I adopted a rule for all my deadline work: **every deadline's
real deadline is three days before the official one** — submitted *and
confirmed* by then, or it escalates immediately. Deadline Minus Three is
that rule turned into a tool, built from the actual failure instead of a
hypothetical one.

## What it does

Deadline Minus Three is a single-page deadline radar for people juggling many
contest/application deadlines:

- Add a deadline (name, official deadline, optional prize/notes). The
  internal deadline — official minus three days — is computed instantly and
  previewed while you type: "Your real deadline: …"
- Every item has a state machine: **not started → prepared → submitted &
  confirmed**. "Prepared" is deliberately not a safe state; it's exactly the
  state my lost entry was in.
- Urgency is color-coded against the **internal** deadline, never the
  official one: red (past internal, unconfirmed — escalate), amber (internal
  within 3 days, unconfirmed), gray (comfortable), green (submitted &
  confirmed, with timestamp).
- A summary header counts red + amber items and names them what they are:
  "silent losses waiting to happen."
- One-click "Mark submitted & confirmed" records the confirmation time.
- Sorted by internal deadline, persisted in localStorage, works offline from
  one HTML file. No account, no server.

## How I built it

Single-file HTML/CSS/JS, no dependencies, no build step — it runs from
`file://` or any static host. Design system generated with the UI/UX Pro Max
skill (flat design for a productivity dashboard), adapted to neutral,
meaning-bearing color: slate neutrals carry the interface and color appears
only where it means something (urgency states), with teal as the single
primary-action color. Deployed to Cloudflare Pages.

## What I tested / iteration

Testing was done with a headless-Chrome harness (`qa/run-qa.js` in the repo),
15 checks, all passing:

- Urgency classification for all four states, including the key case:
  "prepared + past internal deadline = red" (the exact state of the lost
  entry) and "confirmed beats red."
- Internal-deadline arithmetic, countdown formatting (future and past),
  sort order by internal deadline.
- End-to-end flows in a real browser: add an item, mark it submitted &
  confirmed (state + timestamp recorded), reload and verify localStorage
  persistence.
- Mobile layout at 375px (no horizontal overflow) and zero JS errors.

Iteration from testing: seed data is generated relative to first run so the
demo always shows all four urgency states whenever a judge opens it; the
internal-deadline preview in the add form came from realizing the "aha" —
seeing your real deadline — should happen before you even save the item.

## Challenges

The hard part wasn't code, it was honesty about states: most deadline tools
have "done" as a terminal checkbox. The failure that inspired this had three
distinct states that all felt like "done" (built, prepared, submitted) and
only the last one counted. Modeling "prepared but unconfirmed" as an
escalating risk instead of progress is the whole product.

## Reused components disclosure

None. All code written for this buildathon. Design guidance from the UI/UX
Pro Max skill (design-system search); no code, templates, or assets copied.
Deployment used my own pre-existing Cloudflare Pages deploy script
(infrastructure tooling, not part of the submitted app).

## Links

- **Live demo:** https://deadline-minus-three.pages.dev
- **Code:** https://github.com/starwingmaxx/deadline-minus-three
- **Demo/visual walkthrough:** screenshots in repo `qa/desktop.png` and
  `qa/mobile.png`; the live demo is seeded to show all four urgency states
  on first open.

## Remaining submission steps (Matsumoto's Devpost session, via main chat)

1. Join Silicon Valley Buildathon on Devpost (verify join state first — may
   already be joined from an earlier batch; unconfirmed).
2. Create project "Deadline Minus Three" with the copy above.
3. Add live demo + repo links, upload `qa/desktop.png` / `qa/mobile.png`.
4. Submit and verify submitted state — by internal deadline 2026-12-13
   13:45 JST, not the official 2026-12-16.
