---
plane: PowerBI
spotultra_id: "173"
operation_id: Datasets_GenerateTokenInGroup
capability: semantic-models/dataset-tokens/generate-token
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/GenerateToken
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 173 — Datasets_GenerateTokenInGroup

## Commonly confused with

### PowerBI 4 — EmbedToken_GenerateToken

This generates a single embed token that can cover multiple datasets, reports, and target workspaces across the tenant in one request body, rather than this operation's single-dataset, single-group scope addressed directly in the path.

Choose PowerBI 4 when: the token needs to cover more than one dataset, a report, or a target workspace in a single call.
Choose this operation when: the token only needs to cover one already-known dataset in one already-known workspace.
