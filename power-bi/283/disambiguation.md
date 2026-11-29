---
plane: PowerBI
spotultra_id: "283"
operation_id: Reports_GetDatasources
capability: reports/report-datasources/get-datasources
method: GET
path: /v1.0/myorg/reports/{reportId}/datasources
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 283 — Reports_GetDatasources

## Commonly confused with

### PowerBI 211 — Reports_GetDatasourcesInGroup

This is the identical data-source lookup for a paginated report, but scoped to a specific named workspace rather than the caller's own My Workspace — its path carries a `groupId` identifying that workspace.

Choose PowerBI 211 when: the paginated report lives in a specific named workspace identified by its workspace (group) ID.
Choose this operation when: the paginated report lives in the caller's own My Workspace.
