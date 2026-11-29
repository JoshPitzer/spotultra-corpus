---
plane: PowerBI
spotultra_id: "199"
operation_id: Reports_GenerateTokenForCreateInGroup
capability: reports/report-tokens/generate-token-for-create
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/GenerateToken
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 199 — Reports_GenerateTokenForCreateInGroup

## Use this when

- You're building a customer-facing app that lets its users create a brand-new report from an existing dataset, and you need a token to embed that create experience.
- You need an embed token scoped to report creation in a specific workspace, before any report exists.
- You want the created report's embed token to apply row-level security identities from the moment the user starts building it.
- You need to control how long the report-creation embed token stays valid via a lifetime setting.
- You're embedding a "create new report" flow for an external customer against a specific dataset in a specific workspace.
