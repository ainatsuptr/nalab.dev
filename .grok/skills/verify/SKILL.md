---
name: verify
description: Use after changing nalab.dev and before reporting done, to prove lint, typecheck, build, and runtime rendering pass.
---

# Verify nalab.dev

## 1. Dependencies & static checks

```bash
bun install --frozen-lockfile
bun run lint
bun run typecheck
bun run build
```

Pass condition: all commands exit 0 (note: `apps/web` runs `eslint . --max-warnings 0`).

## 2. Runtime check

- Start dev server: `bun run dev` (serves on `http://localhost:3000`).
- Verify `http://localhost:3000` returns HTTP 200 and renders the updated UI without console or hydration errors.
- Stop the dev server after verification.
- Capture evidence: command output summary, HTTP status, or screenshot path.

## 3. Security check

- Confirm no secrets, tokens, cookies, or `.env*` contents appear in output, logs, or `git diff`.
- Confirm `apps/web/AGENTS.md` was not accidentally deleted.

## 4. Report

- Exact commands run and their results.
- Runtime verification result and evidence.
- Any step that could not be verified and why.

Done means steps 1–3 pass with evidence. If any step fails, fix the root cause and rerun.
