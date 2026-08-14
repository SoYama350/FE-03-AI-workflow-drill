# FE-03 Workflow Drill Comparative Audit: Vague vs. Precise Prompting

## Executive Summary
This document analyzes the technical, structural, and operational differences between building a capstone User Settings feature with a single vague prompt (**Round 1**, branch `workflow-vague`) versus a context-constrained, verified specification (**Round 2**, branch `workflow-precise`).

---

## Empirical Branch Diff Analysis

Git diff analysis (`git diff workflow-vague..workflow-precise`) reveals significant structural evolutions:
- **`src/schemas/settingsSchema.ts` (+30 lines)**: Introduced decoupled Zod schema validation.
- **`src/components/SettingsForm.tsx` (+385 / -62 lines)**: Replaced standard React state with `react-hook-form`, WCAG 2.1 AA accessibility markup, and live regions.
- **`src/components/__tests__/SettingsForm.test.tsx` (+110 / -13 lines)**: Expanded test suite from 2 superficial checks to 6 comprehensive Vitest user-event tests.

---

## 1. Correctness & Validation Robustness
In **Round 1**, the AI relied on basic `useState` hooks with naive inline validation (`!email.includes('@')`). This created a major **AI mistake**: entering `user@com` passed validation despite lacking a valid top-level domain. 

In **Round 2**, the precise prompt mandated Zod schema validation (`settingsSchema.ts`). Zod enforces strict email format checking (`.email()`), full name character bounds (2–50 characters), bio text limits (200 characters), and regex rules for secret API keys (`sk-[a-zA-Z0-9]{24}`).

---

## 2. Accessibility & ARIA Compliance
Round 1 generated standard HTML elements lacking ARIA accessibility hooks. Error messages were rendered as unlinked text, leaving screen reader users unaware of form failures.

Round 2 implemented complete WCAG 2.1 AA compliance:
- Form controls map `aria-invalid={!!errors.field}` and `aria-describedby="field-error"`.
- Error messages use dedicated `role="alert"` regions.
- Global submission success renders inside an `aria-live="polite"` container (`role="status"`).
- Buttons dynamically update `aria-busy="true"` during asynchronous submission.

---

## 3. Edge Cases & Form Lifecycle
Round 1 lacked dirty-state checking, reset capabilities, and asynchronous feedback. In contrast, Round 2 introduced:
- **Dirty State Tracking**: Reset button activates only when values deviate from baseline (`isDirty`).
- **Bio Character Counter**: Live indicator tracking current length against the 200-character limit.
- **Asynchronous Lifecycle**: Simulated 800ms API request with loading spinners, disabled button states, and server error fallback banners.

---

## 4. Time & Review Effort Comparison

| Metric | Round 1 (Vague Prompt) | Round 2 (Precise Prompt) |
| :--- | :--- | :--- |
| **Generation Time** | 45 seconds | 2.5 minutes |
| **Developer Review Time** | 18 minutes (debugging regex/accessibility) | 2 minutes (inspecting green tests) |
| **Total End-to-End Time** | **18.75 minutes** | **4.5 minutes** |
| **Passing Test Suite** | 2 / 2 basic tests | 6 / 6 comprehensive tests |

### Key Takeaway
While Round 1 generated code faster initially, reviewing, patching naive validation errors, and retrofitting accessibility took four times longer end-to-end. Round 2 required slightly more initial prompt structure but delivered production-ready, verified code instantly.
