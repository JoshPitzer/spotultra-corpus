# capability-gaps.json

Declares capabilities a person may ask for that Microsoft does not offer through its public REST APIs, so that a consumer can say so plainly instead of returning only near-matches. Spotultra MCP validates the file today but does not yet match gaps (see below). Each gap gives Microsoft's position and where it is documented, the phrases that ask for it, the nearest supported operations in the order to offer them, and near-matches that are not this capability.

Location: `capability-gaps.json` at the repository root. Optional: an absent file means no gaps. Written by hand; not a derived file. Checked by `tools/check-corpus` (checks `documents` and `capability-gaps`).

## Keys

The shape is closed: no other key is allowed at any level.

| Key | Type | Meaning |
| --- | --- | --- |
| `document` | string | `"capability-gaps"`. |
| `gaps` | array | One entry per capability. Not empty. |

Each gap:

| Key | Type | Meaning |
| --- | --- | --- |
| `id` | string | Unique among the gaps. |
| `capability` | string | What the person would be asking for, in a sentence. |
| `phrases` | array of string | The corpus's matching rule, which no consumer applies yet: a gap matches a search query or a plan's stated need when one phrase occurs in it: the phrase's words in order, with at most two other words between neighbours. Words are runs of Unicode letters and digits, compared after NFKC normalization, lower-casing and a light stem (one of -ing, -ed, -es, -s removed, then a final e), so `share lakehouse` matches "sharing a lakehouse with". Inflected variants are not listed. Every phrase has at least one word, and no two phrases of a gap have the same stemmed words in the same order. |
| `statement` | string | Microsoft's position, in the corpus's own words. |
| `evidence` | array | Not empty. Each entry is `{ source, says }`: an https URL of the Microsoft page, and what it shows, paraphrased. No text from a Microsoft Learn REST reference page is reproduced (see [cards.md](cards.md#sources-and-quotation)). |
| `nearest` | array | Not empty. Each entry is `{ operation, gives }`: a live operation (`{plane-directory}/{id}`) and what it gives the person, in the order to offer them. |
| `not` | array, optional | Each entry is `{ operation, is }`: a live operation that looks like this capability, and what it is instead. |

## Invariants

- Every `nearest` and `not` operation is in `index.json` and not retired.
- A gap names an operation at most once across `nearest` and `not`.
- A phrase is chosen so that it does not match requests the corpus can serve. Matching is by stemmed words in order, not by meaning: `share item` also matches "new Share item" (the Fabric item type named Share), which is why the item-permissions gap uses `share item user` and `share item group` instead, and `share report` matches "a shared workspace report", which is why it uses `share report with`. Phrases are measured against every live operation's search terms and the first paragraph of its `## What it does` before they are added.

## What the MCP does with it

`packages/server-core/src/sources/gaps.ts` (`loadGaps`) reads the file when the corpus is validated at install and update and when the server starts. Every released MCP build (0.1.0 and later) lists it among the installed files (`corpusContent` in `packages/servers/api-operations/src/composition/inspect.ts`). It checks the closed shape, that `document` is `capability-gaps`, that gap ids are unique, that each gap has at least one non-blank phrase, and that every `nearest` and `not` operation is live. A file that fails any of these makes the corpus invalid: install and update refuse the commit, and `operation_search` reports `capability_gaps_unavailable`.

The MCP does not yet use the gaps: `operation_search` and `operation_plan` return no gap, whatever the query. Matching was removed from the MCP before its first release.

## Example

The one gap today, abridged:

```json
{
  "document": "capability-gaps",
  "gaps": [
    {
      "id": "item-permissions",
      "capability": "Give a person, group or service principal access to one Fabric item: share an item, grant item permissions or direct access.",
      "phrases": ["share item user", "share lakehouse", "grant item permission", "direct access"],
      "statement": "Microsoft offers item sharing and direct access only in the Fabric portal. …",
      "evidence": [{ "source": "https://learn.microsoft.com/fabric/fundamentals/share-items", "says": "…" }],
      "nearest": [{ "operation": "power-bi/245", "gives": "A workspace role (Viewer or higher) …" }],
      "not": [{ "operation": "fabric/355", "is": "A OneLake data access role …" }]
    }
  ]
}
```

## Open questions

- The window of two words between neighbours misses longer wordings, such as "share a Power BI report with" for `share report with`. Whether to add phrases for such wordings is decided gap by gap.
