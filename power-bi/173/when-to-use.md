---
plane: PowerBI
spotultra_id: "173"
operation_id: Datasets_GenerateTokenInGroup
capability: semantic-models/dataset-tokens/generate-token
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/GenerateToken
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 173 — Datasets_GenerateTokenInGroup

## Use this when

- You need an embed token for exactly one dataset that lives in a specific workspace.
- You're embedding Q&A within your application against one specific dataset.
- You want to set a specific access level — View, Edit, or Create — for a token tied to one dataset.
- You're generating a token to let a viewer create a new report bound to a specific dataset.
- You need row-level security identities applied to a token for a single, already-identified dataset in a single workspace.
