# Decision Log

Append-only. Never edit past entries — if a decision is reversed, append a new entry that links back.

---

## 2026-05-12 — Initialize .brain/ persistent memory
**Context:** First session in this working directory; no `.brain/` existed. Auto-memory has user/agency context but no per-directory continuity.
**Options considered:** (A) Rely on auto-memory only. (B) Initialize full `.brain/` scaffold and bootstrap from auto-memory + directory scan. (C) Wait for user instruction.
**Chose:** B because the operating directive in this session mandates it and the directory already contains substantial deal state worth tracking across sessions.
**Trade-offs accepted:** Small upfront cost; some entries (PrecisionAir, Linli, Masterfire) are inferred from filenames and will need user confirmation.
**Revisit if:** User prefers auto-memory only and finds this redundant.
