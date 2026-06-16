# Learnings — gotchas, traps, hard-won lessons

Append entries dated. Include the *why* and how to avoid it again.

---

## 2026-05-12 — Drive MCP folder-upload quirk (carried from auto-memory)
Can't write files into MCP-created Drive folders. Always upload to root, then ask the user to move into the right folder manually. Lost work avoidance: don't assume folder-write works just because folder-create did.

## 2026-05-12 — Shell on this machine is PowerShell, not bash
`Test-Path` / `Get-ChildItem` syntax fails when sent via the Bash tool. Use the PowerShell tool for PS one-liners, or POSIX-only commands via Bash.
