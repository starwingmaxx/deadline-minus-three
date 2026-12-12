# Deadline Minus Three

**The real deadline is three days early.**

A deadline radar for people juggling many contest and application deadlines.
It tracks *submission state*, not just dates — because a finished package
that was never actually submitted is worth exactly zero.

**Live demo:** https://deadline-minus-three.pages.dev

## The rule

Every deadline's real deadline is **three days before** the official one.
Submitted and confirmed by then — or it escalates.

This tool was born from a real miss: a submission package was fully ready,
but sign-in/registration was never confirmed, and the entry expired
unsubmitted on deadline day. Ordinary deadline trackers would have shown
that item as "due today, fine." Deadline Minus Three would have flagged it
red three days earlier.

## What it does

- Add deadlines (name, official deadline, optional prize/notes). The internal
  deadline (official − 3 days) is computed and previewed as you type.
- Each item carries a state machine: **not started → prepared →
  submitted & confirmed**. "Prepared" is deliberately *not* a safe state.
- Urgency is judged against the **internal** deadline:
  - 🔴 **Escalate** — past internal deadline, not confirmed
  - 🟠 **Near** — internal deadline within 3 days, not confirmed
  - ⚪ **Comfortable** — internal deadline further out
  - 🟢 **Submitted & confirmed** — with the confirmation timestamp
- A summary header counts red + amber items: *"silent losses waiting to
  happen."*
- One-click "Mark submitted & confirmed" records when confirmation happened.
- Sorted by internal deadline. Persists in `localStorage`. No account, no
  server, works offline from a single HTML file.

## Run it

Open `index.html` in any browser, or visit the live demo above. That's it —
no build step, no dependencies.

## Testing

Verified with a headless-Chrome harness (`qa/run-qa.js`): urgency
classification for all four states, internal-deadline arithmetic, countdown
formatting, sort order, add-item flow, confirm flow with timestamp,
localStorage persistence across reload, no horizontal overflow at 375px,
and zero JS errors. Screenshots: `qa/desktop.png`, `qa/mobile.png`.

## License

MIT
