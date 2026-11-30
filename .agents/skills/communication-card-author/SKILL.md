---
name: communication-card-author
description: Write, rewrite or review technique cards for the Communication app (artifacts/tc-reference). Use when adding a TC card, editing card lines, syncing the Library summary, rewording saveable phrases or checking a card against the voice, citation and invariant rules before merge.
risk: safe
source: local
source_type: local
date_added: '2026-11-30'
author: BigSimmo
tags:
- content
- communication-cards
- copywriting
- review
tools:
- claude-code
- antigravity
- gemini-cli
- codex-cli
---

# Communication card author

Use this when a change touches a card module in `artifacts/tc-reference/src/lib/cards/` or the light metadata that mirrors it. A card is finished when it reads like a warm, sharp Australian talking, every claim traces to a real source, and the repository checks pass without loosening them.

## 1. Real-human voice rubric

Every spoken field must sound like something a person would actually say over coffee, at dinner or in a normal meeting. Spoken fields are `phraseBank` phrases, `decisionTree[].phrase`, `scenarios[].phrase`, `ladder` rows, `example.with` and `example.without`, `depthDial[].phrase`, `recoveryPhrases`, `bestRecoveryLine`, `chains[].example` and quoted lines inside `coreFormula`, `fieldTip`, `method` and `drill`.

- Australian English spelling (`recognise`, `organisation`, `humour`, `practise` as a verb). Keep US spelling only inside proper names of journals or organisations.
- Natural contractions (`I'm`, `don't`, `that's`). Everyday Australian words are welcome where they fit, never as caricature.
- No therapy-speak in spoken lines: no "I'm hearing that", "holding space", "sit with that" as jargon, "validate" inside a quote, "show up" as a feelings verb.
- No corporate jargon in spoken lines: no "circle back", "bandwidth", "stakeholder", "alignment", "owner and deadline", "by close of business", "unpack".
- Keep everyday cards everyday. Clinical sequences belong in the medical playbooks in `artifacts/tc-reference/src/lib/playbook-templates.ts`; card examples use cafés, sharehouses, family, sport, trades and ordinary workplaces.
- Cite research terms such as affect labelling or reactance only in `whyItWorks` or `calibration`, explained in plain words.

## 2. Read-aloud cringe test

Say each positive line out loud before committing it. Rewrite it if any answer is yes:

1. Would a smart, warm person feel awkward saying this to a friend or colleague?
2. Does it need a blank filled in first (`[name]`, `[feeling]`, a bare `X`, `Y` or `Z`)?
3. Does it trail off with `...` where the real words should be? Trailing off is only allowed in weak or "without" examples that show the mistake.
4. Does it start with a label such as "Basic:", "Softer:" or "Short version:"?
5. Does it contain an em dash, a semicolon or an arrow? Use a comma, a full stop or two short sentences.

Put stage directions outside the quote, in `scenarios[].move`, `method` or the formula prose. `ladder[0].best` is copied straight to the clipboard by the best-line dock, so it must be a clean, finished line.

## 3. Citation standard

- Every card carries at least one `sources[]` entry with a live `https://` URL: a DOI link, PubMed record or a primary practitioner or organisation page. Check the link resolves before adding it.
- Match the claim to the evidence. Note mixed or contested findings honestly in `whyItWorks`, and do not repeat pop-psychology myths (the misused 7-38-55 rule, power-pose hormone claims, "because always works", locked eye contact as proof of honesty).
- Named frameworks and acronyms (SBI, DEAR MAN, SPIKES, iSoBAR, BIFF and similar) always name their source.

## 4. Library summary and metadata sync

Each card has a light entry in `artifacts/tc-reference/src/lib/data.ts` so the Library never loads card content.

- Keep `overview.minimumViableMove` to 90 characters or fewer where possible, start it with an imperative verb, and copy it character for character into the `summary`. A longer move needs a shorter summary condensed from it.
- `impact` (lower case) and `difficulty` must match `overview` exactly.
- New cards also go in `artifacts/tc-reference/src/lib/cards.ts` and in one subgroup of `artifacts/tc-reference/src/lib/category-groups.ts` (each group holds 3 to 12 cards).
- Lines used by "Help me right now" in `artifacts/tc-reference/src/lib/situations.ts` are copied word for word from the cards. Change a coupled card line and its situation together, and keep situation lines free of names.
- The `distressed-or-unsafe` situation and the card lines it copies from TC098 and TC012 are clinically reviewed. Leave them exactly as they are unless Josh gives explicit clinical sign-off.

## 5. Rewording saved phrases

People save phrases as card id plus exact text, so rewording a saveable line (phrase bank, `ladder[].best`, `scenarios[].phrase`, `recoveryPhrases`) would silently drop their saved copy.

1. Map the old text to the new text in `artifacts/tc-reference/src/lib/rephrased-phrases.ts`. The saved-phrase guard hashes each key exactly as written, so normally the key is the old text verbatim. The one exception is an old line wrapped in a full pair of quotes: the app strips that wrap before looking the key up, so key it without the outer quotes and also add the guard's printed hash for the quoted original to `retired`. The app loads this map lazily, after first paint and only for people who have saved phrases.
2. If a line is removed with no replacement, add the hash printed by the guard to `retired` in `artifacts/tc-reference/src/test/fixtures/saved-phrase-snapshot.json`.
3. Refresh the snapshot once nothing is unaccounted for:

```bash
UPDATE_PHRASE_SNAPSHOT=1 pnpm --filter @workspace/tc-reference exec vitest run src/test/saved-phrase-guard.test.ts
```

## 6. Invariant checklist before merge

- Exactly seven drill entries labelled Day 1 to Day 7, canonical tones, unique phrase-group ids and no repeated phrase within a card.
- Non-empty `sources`, `depthDial` and `liveThreadClues` on every card.
- `relatedTechniques` only point at cards that exist, and overlapping cards say how they differ.
- Card text stays WinAnsi-safe (no emoji or Unicode arrows) so the generated PDFs render.
- Run the project gates from the repository root:

```bash
pnpm run typecheck
pnpm --filter @workspace/tc-reference exec vitest run src/test/content-invariants.test.ts src/test/situations.test.ts src/test/saved-phrase-guard.test.ts src/test/search-real-corpus.test.ts
pnpm -r --if-present run test
pnpm --filter @workspace/tc-reference build
pnpm --filter @workspace/tc-reference run budget
```

If the card text index outgrows its gzip budget because content was added on purpose, re-measure it and raise the budget in `artifacts/tc-reference/scripts/check-bundle-budget.mjs` with a short reason, rather than trimming real content. Unexpected growth in the entry or vendor chunk is a regression to fix.
