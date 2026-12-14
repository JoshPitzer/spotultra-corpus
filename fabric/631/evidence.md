---
plane: Fabric
spotultra_id: "631"
operation_id: SQLAuditSettings_SetAuditActionsAndGroups
capability: sql/sql-audit-settings/set-actions-and-groups
method: POST
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit/setAuditActionsAndGroups
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 631 — SQLAuditSettings_SetAuditActionsAndGroups

## Spec source

`tools/sources/authoring/sql/actions/sql-audit-settings.json` — the operation located by `"x-spotultra-spotultra-id": "631"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-audit-settings.json` (spec record)

Permissions: "The caller must have *audit* item permission." (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit/setAuditActionsAndGroups"]["post"].description`)
Required Delegated Scopes: `Item.Audit.All`. (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit/setAuditActionsAndGroups"]["post"].description`)
Other status codes: `ItemNotFound` — "The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit/setAuditActionsAndGroups"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/sqlendpoint/sql-audit-settings/set-audit-actions-and-groups

Service: SQLEndpoint. API Version: v1.
Purpose: sets which audit action groups and audit actions are in effect on a given SQL endpoint.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit/setAuditActionsAndGroups`.
URI parameters: `itemId` (path, required, uuid); `workspaceId` (path, required, uuid).
Request body (required): a JSON array of strings — the audit action group names to apply.
Response: 200 OK with no response body on success.
429 Too Many Requests returns a `Retry-After` header.
This Microsoft-published reference page names the governed resource "SQL endpoint" throughout — not "warehouse" — confirming the operation sets audit action groups specifically for a Fabric item of type `sqlEndpoints`. This path exists only under the `sqlEndpoints` resource family in this inventory; there is no equivalent dedicated action-groups-only endpoint for `sqlDatabases` items here (SQL database action groups are instead set as part of the full update operation, id 624).

### https://learn.microsoft.com/fabric/data-warehouse/sql-audit-logs

Applies to SQL analytics endpoints and warehouses in Microsoft Fabric. The database-level audit action groups and actions sections document the permitted Fabric SQL audit strings and map the portal's friendly event names to their underlying SQL Audit action-group strings.

## Maintained response shape

The maintained 200 response references `common.SqlAuditSettings`, exposing the returned audit settings. See the operation’s maintained spec record named above.
