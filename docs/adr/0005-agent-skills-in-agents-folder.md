# 0005. Agent skills live in `.agents/skills`, linked into `.claude/skills`

- Status: Accepted
- Date: 2026-12-12

## Context

Third-party agent skills (impeccable, ponytail) were installed with a skills installer that writes to `.agents/skills/` and records versions in `skills-lock.json`. Claude Code loads project skills only from `.claude/skills/`.

## Decision

Keep `.agents/skills/` as the installed source and add relative symlinks in `.claude/skills/` for each skill Claude Code should load. `.agents/` is excluded from ESLint and Prettier.

## Alternatives

- **Copy the skills into `.claude/skills/`:** two copies that drift apart when the installer updates.
- **Install as Claude Code plugins:** `/plugin` was not available in this environment.

## Consequences

- Updates from the installer apply automatically.
- `.agents/` and `.claude/skills/` must be committed together, otherwise the links break on clone.
- The impeccable skill downloads a native binary from its GitHub releases on first use (checksum-verified). Review before upgrading.
