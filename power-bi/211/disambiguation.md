---
plane: PowerBI
spotultra_id: "211"
operation_id: Reports_GetDatasourcesInGroup
capability: reports/report-datasources/get-datasources
method: GET
path: /v1.0/myorg/groups/{groupId}/reports/{reportId}/datasources
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 211 — Reports_GetDatasourcesInGroup

## Commonly confused with

### PowerBI 283 — Reports_GetDatasources

This is the identical data-source lookup for a paginated report, but scoped to the caller's own My Workspace rather than a specific named workspace — its path carries no `groupId`.

Choose PowerBI 283 when: the paginated report lives in the caller's own My Workspace, not a named workspace.
Choose this operation when: the paginated report lives in a specific named workspace identified by its workspace (group) ID.

### Fabric 353 — Items_ListItemConnections

Fabric 353 lists the connections an item is bound to, addressed by workspace ID and item ID. Fabric answered it with HTTP 400 `OperationNotSupportedForItem` for a paginated report.

Choose Fabric 353 when: the item is not a paginated report and the person wants the connections it is bound to.
Choose this operation when: the item is a paginated report (item type `PaginatedReport`) and the person wants the data sources it uses; the workspace ID is `groupId` and the report ID is `reportId`.
