# AI Workflow Drill — Vague Prompt vs. Precise Spec

**I shipped a small frontend feature with an AI pair-programmer — twice. Then I audited what each round cost in time, quality, and rework. The receipts are in this repo.**

> **This repo is the living answer to the 2026 interview question:** *"What would you change about an AI-generated solution — and why?"* — with data, not vibes

 Read **[`WORKFLOW.md`](./WORKFLOW.md)** fer the full comparative audit;**[`CLAUDE.md`](./CLAUDE.md)** fer the enforced engineering rules



## What this repo is

Two branches of the same settings-form feature, built like a controlled experiment:

- **`workflow-vague` (Round 1)** — one loose prompt: *"build me a settings form"*. Fast to generate, slower to *trust*
- **`workflow-precise` (Round 2)** — a context-constrained, verified spec: Zod schema mandated, WCAG 2.1 AA ARIA rules listed, Vitest requirements set upfront,react-hook-form architecture pinned. Slower to prompt, production-ready at commit.



## The headline finding (measured, not vibes)

| Metric | Round 1 — Vague | Round 2 — Precise |
| :--- | ---: | ---: |
| Time to generate | 45 s |	2.5 min |
| Developer review time |	18 min (debugging regex + retrofitting a11y) |	2 min (inspecting green tests) |
| End-to-end total |	18.75 min |	4.5 min |
| Passing tests |	2 / 2 basic |	6 / 6 comprehensive |

**Even though the vague prompt *generated* code 3× faster,the precise spec *shipped production-ready code 4× faster end-to-end*.** The 18-minute "review" wasn't review—— it was *rework that the AI could have been told about upfront* The numbers, not the vibes, are why I now write specs first(Full details in [`WORKFLOW.md`](./WORKFLOW.md))

## What Round 2 (precise) actually ships

- **Zod-decoupled validation** — `settingsSchema.ts`: full-name bounds (2–50), email `.email()`, bio ≤200, theme enum, toggles, and `sk-[a-zA-Z0-9]{24}` API-key regex—— no more `!email.includes('@')` naivety
- **WCAG 2.1 AA form** — `aria-invalid` + `aria-describedby` on every field,`role="alert"` errors,`aria-live="polite"` success region,`aria-busy` during submission
- **Form lifecycle** — dirty-state-aware reset (disabled unless `isDirty`), live bio counter, simulated async submit with spinners + server-error fallback
- **6 Vitest user-event tests** — initial render defaults, ARIA alert errors, async submission states, success status region—— green `npm test` exit 0



## Why I built it (and why it's called a *drill*)

Because "I use AI" is table-stakes clerk talk in 2026—— every candidate says it. What separates engineers is *how they verify, direct, and override AI output*. I built this as a **drill**: train the workflow of *spec-first, test-mandated, review-rigorous* AI collaboration until it's muscle memory—— then prove it with an empirical before/after This repo exists so I can show, not tell:**"this is what 18 minutes of rework looks like;here's the spec that eliminates it"**



## Key decisions & tradeoffs

**1. Precise spec vs. fast first-draft**
- **Chose**: invest in a precise spec (Zod + ARIA + test mandates) upfront—— 30 extra seconds of prompting
- **Why**: the WORKFLOW numbers.disambiguation—— rework is 4× more expensive than specification. The spec also made *review* fast: green tests = verify,not re-read everything
- **Tradeoff accepted**: prompt authoring is now a first-class skill I practice each sprint;the spec is a living doc (CLAUDE.md) that travels with the repo



**2. react-hook-form + Zod resolver vs. hand-rolled useState validation**
- **Chose**: decoupled schema (`settingsSchema.ts`) wired via `zodResolver`,no inline regex** —
- **Why**: validation rules become data (testable, shareable, serializable()),not scattered `if` statements;Zod's `.email()` etc. don't have the `user@com` hole Round 1 had
- **Tradeoff accepted**: two dependencies + a resolver pattern to learn—— worth it for forms that grow

**3. Enforced test coverage vs. "tests are nice-to-have"**
- **Chose**: mandating Vitest + user-event suites per component in CLAUDE.md—— every interactive component ships with passing tests,
- **Why**: automated verification flips *"did AI do it right?"* into *"does the suite pass?"*—— the cheapest high-signal review loop there is for AI-generated UI
- **Tradeoff accepted**: test time on small components seems like overhead—— until one AI-generated regex bug costs 18 minutes of review, at which point it's an insurance policy,not a tax



## 💥 What failed / what I'd do differently

- **Round 1's regex hole**: `user@com` passed validation until a human caught it during review—— exactlythe failure mode tests exists to catch Fix already shipped in Round 2 via Zod
- **I'd time-box even harder**: when AI stalls on a structural question (e.g. "where do tests live"),I now stop it and cut the ambiguity myself instead of re-prompting—— the human should own architecture decisions,
- **I'd automate the audit**: the WORKFLOW numbers were produced by manual time-keeping;next iteration I'd wrap each round in `hyperfine`-style timings + CI-published test durations so the comparison is reproducible by anyone cloning the repo,



## 🤖 How I used AI here

- **AI generated**: both full implementations of the form;the Round 2 spec (schema, rules, test list) was executed by the model with minimal human edits
- **Human-owned**: the *spec itself* — every validation rule, ARIA requirement, and test mandate in CLAUDE.md was written by a human (me) who *knows* what production form code requires;;the architecture verdict (react-hook-form + Zod) chosen before prompting;;the before/after audit methodology;;and this framing—— algorithm-free storytelling about judgment,not claiming AI wrote my judgment
- **What got overridden**: Round 1's inline validation and missing a11y—— caught by review + tests,and replaced wholesale in Round 2proof shipped the fix in-commit,so future me (and you) can diff exactly what "overriding AI output" looks like





## 📸 Screenshots

The drill in action — same form, two very different prompts behind it. Captured from the local build.

| Clean slate | After saving |
|---|---|
| <img src="docs/screenshots/settings-clean.png" width="680" alt="Settings form — clean state"> | <img src="docs/screenshots/settings-invalid.png" width="680" alt="Settings form — validation errors after submit with invalid email"> |

Full-res images in `docs/screenshots/` (`settings-submitted.png` shows the intermediate state)。

## Getting started

```bash
npm install
npm run dev          # http://localhost:5173 (Round 2 form lives on main)
npm test             # vitest run - 6/6
npm run build
#   See branches workflow-vague vs. workflow-precise to diff the two rounds:
# git diff workflow-vague..workflow-precise
```



## License

The repo has no LICENSE file committed yet—— see the original exercise scaffolding. (MIT to be added on request.)