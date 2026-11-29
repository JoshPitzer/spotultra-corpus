---
plane: PowerBI
spotultra_id: "208"
operation_id: Reports_GenerateTokenInGroup
capability: reports/report-tokens/generate-token
method: POST
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/GenerateToken
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 208 — Reports_GenerateTokenInGroup

## Commonly confused with

### PowerBI 199 — Reports_GenerateTokenForCreateInGroup

This operation generates a token for creating a brand-new report from a dataset — its path carries no `reportId`, because no report exists yet, and its access level is `Create` rather than View or Edit.

Choose PowerBI 199 when: no report exists yet and the goal is to let someone create a brand-new report from a dataset.
Choose this operation when: a report already exists and needs to be embedded for viewing or editing.
