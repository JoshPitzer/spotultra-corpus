---
plane: PowerBI
spotultra_id: "199"
operation_id: Reports_GenerateTokenForCreateInGroup
capability: reports/report-tokens/generate-token-for-create
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/GenerateToken
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 199 — Reports_GenerateTokenForCreateInGroup

## Commonly confused with

### PowerBI 208 — Reports_GenerateTokenInGroup

This operation generates a token to embed an existing report, identified by a `reportId` in the path, to view or edit it — it requires an already-published report rather than only a dataset.

Choose PowerBI 208 when: a report already exists and needs to be embedded for viewing or editing.
Choose this operation when: no report exists yet and the goal is to let someone create a brand-new report from a dataset.
