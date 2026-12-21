<!-- prettier-ignore-start -->

<!-- BEGIN:shared-cloud-working-rules -->
# Shared working rules

Shared working rules live in the `ai-rules` repository (`core.md`, with detail in `working-rules.md` and `AGENT-CONTRACT.md`). Local and configured cloud hosts load `core.md` via global rules; hosted repository sessions without a local copy should read `core.md` from `ai-rules` directly. Do not copy shared rules into this file. For repository context and memory rules, read `docs/agents/shared-context-and-memory.md`.
<!-- END:shared-cloud-working-rules -->

<!-- prettier-ignore-end -->

# Communication project instructions

This is the standalone `BigSimmo/Communication` repository. Use its current README and package scripts; preserve concurrent work and verify the actual checkout and repository destinations before writes. Do not transfer PsychSift, Ward Flow or Caring Contacts services or permissions here.

Read and follow [task lifecycle and receipt handoff](docs/task-receipts.md) at task start, checkpoint, blocker, resume and completion. Reuse the original task identity; local receipt export is a handoff, not canonical reconciliation or permission to publish. Keep transcripts, credentials and private data out of receipts.

## Git safety

- Never push to `main`, directly or by any other route. Every change reaches `main` only through a pull request.
- Never force-push (`--force`, `--force-with-lease`, `+refspec`), and never rewrite history on any branch that has been pushed.
- Never bypass hooks or checks (`--no-verify`, disabled hooks). If a hook fails for environmental reasons, report it rather than working around it.
- Fetch and merge `origin/main` into your branch before each push (`git fetch origin && git merge origin/main`), then push it as a normal fast-forward. Rebase only commits that have never been pushed.
