---
plane: Fabric
spotultra_id: "663"
operation_id: SQLAuditSettings_SetAuditActionsAndGroups
capability: warehouse/sql-audit-settings/set-actions-and-groups
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit/setAuditActionsAndGroups
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 663 — SQLAuditSettings_SetAuditActionsAndGroups

## Spec source

`tools/sources/authoring/warehouse/actions/sql-audit-settings.json` — the operation located by `"x-spotultra-spotultra-id": "663"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/sql-audit-settings.json` (spec record)

Summary: "Update the audit actions and groups for this warehouse." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit/setAuditActionsAndGroups"]["post"].summary`)
Permissions: "The caller must have *audit* item permission." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit/setAuditActionsAndGroups"]["post"].description`)
Required Delegated Scopes: "Item.Audit.All" (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit/setAuditActionsAndGroups"]["post"].description`)
URI parameters: `itemId` (path, required, uuid) — "The item ID." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit/setAuditActionsAndGroups"]["post"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit/setAuditActionsAndGroups"]["post"].parameters[0].description`)
Request body: `setAuditActionsAndGroupsRequest` (string[]) — "Set audit actions and groups request payload." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit/setAuditActionsAndGroups"]["post"].parameters[2].description`) Sample request body: `["SUCCESSFUL_DATABASE_AUTHENTICATION_GROUP", "FAILED_DATABASE_AUTHENTICATION_GROUP", "BATCH_COMPLETED_GROUP"]`.
Responses: 200 OK — "Request completed successfully." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit/setAuditActionsAndGroups"]["post"].responses["200"].description`) (no response body); 429 Too Many Requests — rate limit exceeded, `Retry-After` header returned; Other status codes — common error code `ItemNotFound` ("The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit/setAuditActionsAndGroups"]["post"].responses.default.description`)).

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/fundamentals/whats-new-archive.md

The blog post "Introducing SQL Audit Logs for Fabric Data Warehouse" describes this call as adding specific action groups to be audited, giving the example of adding the `DATABASE_OBJECT_PERMISSION_CHANGE_GROUP` action group to the audit logs.

### https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/sql-audit-settings/set-audit-actions-and-groups

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit/setAuditActionsAndGroups`

### https://learn.microsoft.com/fabric/data-warehouse/sql-audit-logs

Applies to SQL analytics endpoints and warehouses in Microsoft Fabric. The database-level audit action groups and actions sections document the permitted Fabric SQL audit strings and map the portal's friendly event names to their underlying SQL Audit action-group strings.

## Maintained response shape

The maintained 200 response references `common.SqlAuditSettings`, exposing the returned audit settings. See the operation’s maintained spec record named above.
