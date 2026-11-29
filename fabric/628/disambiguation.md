---
plane: Fabric
spotultra_id: "628"
operation_id: Items_ListSQLEndpoints
capability: sql/sql-endpoint/list
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 628 — Items_ListSQLEndpoints

## Commonly confused with

### Fabric 632 — Items_GetConnectionString

This sibling retrieves the SQL connection string for one already-identified SQL endpoint rather than listing the endpoints that exist in a workspace.

Choose Fabric 632 when: the ID of a specific SQL endpoint is already known and its connection string is needed to connect a client tool.
Choose this operation when: the goal is to see which SQL endpoints exist in a workspace in the first place.

### Fabric 633 — Items_RefreshSqlEndpointMetadata

This sibling triggers a refresh of the tables within one specific, already-identified SQL endpoint rather than listing endpoints.

Choose Fabric 633 when: the tables behind a specific SQL endpoint need to be re-synced with their source data.
Choose this operation when: the task is discovery — finding out which SQL endpoints exist in a workspace — not refreshing any of them.
