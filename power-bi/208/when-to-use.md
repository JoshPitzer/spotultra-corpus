---
plane: PowerBI
spotultra_id: "208"
operation_id: Reports_GenerateTokenInGroup
capability: reports/report-tokens/generate-token
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/GenerateToken
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 208 — Reports_GenerateTokenInGroup

## Use this when

- You're embedding an existing report from a specific workspace into a customer-facing application and need a token to view or edit it.
- You need to let an embedded report be saved as a new report, via `allowSaveAs`.
- You want an embed token that applies row-level security identities to an existing report a customer is viewing.
- You need to control how long an embedded report's viewing or editing session stays valid.
- You're embedding an existing report for editing rather than just viewing, and need a token with edit-level access.
