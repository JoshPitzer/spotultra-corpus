---
plane: PowerBI
spotultra_id: "4"
operation_id: EmbedToken_GenerateToken
capability: semantic-models/dataset-tokens/generate-token-multi
method: POST
path: /v1.0/myorg/GenerateToken
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 4 — EmbedToken_GenerateToken

## Commonly confused with

### PowerBI 173 — Datasets_GenerateTokenInGroup

This generates an embed token scoped to one specific dataset within one specific group, addressed directly by `groupId` and `datasetId` in the path, rather than this operation's ability to name a mixed list of datasets, reports, and target workspaces — potentially spanning multiple workspaces — in a single request body.

Choose PowerBI 173 when: an embed token for exactly one already-known dataset in one already-known workspace is all that's needed.
Choose this operation when: the token needs to cover multiple items — several datasets, reports, or target workspaces — in a single request.
