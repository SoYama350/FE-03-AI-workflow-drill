# Project Engineering Rules & AI Guidelines

## Core Development Commands
- **Dev Server**: `npm run dev`
- **Run Tests**: `npm test` or `npx vitest run`
- **Build**: `npm run build`

---

## Mandated Project Architecture Rules

### 1. Form Validation Architecture
- **Rule**: All interactive forms MUST use `react-hook-form` paired with a decoupled `Zod` schema (`zodResolver`).
- **Violation**: Using unconstrained `useState` hooks, raw DOM form data, or inline regex validation for form inputs.
- **Verification**: Code review check for `resolver: zodResolver(schema)` in form declarations.

### 2. Accessibility & ARIA Compliance (WCAG 2.1 AA)
- **Rule**: Every input control MUST link to a `<label htmlFor="...">`, set `aria-invalid={!!errors.field}`, and reference field error elements via `aria-describedby="{field}-error"`. Error elements MUST declare `role="alert"`.
- **Violation**: Input elements without explicit `htmlFor` label links or missing `aria-invalid` / `aria-describedby` props.
- **Verification**: `getByRole('alert')` and `toHaveAttribute('aria-invalid', 'true')` checks in Vitest suites.

### 3. Test Coverage & Verification Loop
- **Rule**: Every UI component MUST have a corresponding Vitest test suite under `src/components/__tests__/` covering initial render, validation error states, async submission loading (`aria-busy`), and success status regions (`role="status"`).
- **Violation**: Committing UI components without matching passing unit/integration test files.
- **Verification**: `npm test` exit code 0 requirement in CI/pre-commit.

### 4. Form Lifecycle & State Handling
- **Rule**: Reset buttons MUST be disabled unless `formState.isDirty` is true, and submit buttons MUST set `aria-busy="true"` and disable user interactions during async API calls.
- **Violation**: Reset buttons that clear form state when no changes exist, or submit buttons without loading state indicators.
- **Verification**: Automated user-event tests asserting `isDirty` toggle behavior.
