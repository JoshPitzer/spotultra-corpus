---
plane: Fabric
spotultra_id: "630"
operation_id: SQLAuditSettings_UpdateSQLAuditSettings
capability: sql/sql-audit-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 630 — SQLAuditSettings_UpdateSQLAuditSettings

## Spec source

`tools/sources/authoring/sql/actions/sql-audit-settings.json` — the operation located by `"x-spotultra-spotultra-id": "630"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-audit-settings.json` (spec record)

Permissions: "The caller must have *audit* item permission." (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit"]["patch"].description`)
Required Delegated Scopes: `Item.Audit.All`. (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit"]["patch"].description`)
Other status codes: `ItemNotFound` — "The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit"]["patch"].responses.default.description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-warehouse/configure-sql-audit-logs.md

This Microsoft-published reference page names the governed resource "SQL endpoint" throughout — not "warehouse" — confirming the operation governs SQL endpoint audit settings for a Fabric item of type `sqlEndpoints`, distinct from the SQL database update operation in this same inventory (id 624) and from the separately documented Warehouse audit-settings resource (`/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/settings/sqlAudit`, see "Configure SQL Audit Logs in Fabric Data Warehouse," https://learn.microsoft.com/en-us/fabric/data-warehouse/configure-sql-audit-logs), which is outside this inventory.

### https://learn.microsoft.com/en-us/rest/api/fabric/sqlendpoint/sql-audit-settings/update-sql-audit-settings

Service: SQLEndpoint. API Version: v1.
Calling this operation modifies a SQL endpoint's settings.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit`.
URI parameters: `itemId` (path, required, uuid); `workspaceId` (path, required, uuid).
Request body `SqlAuditSettingsUpdate`: `retentionDays` (integer, default 0), `state` (Enabled/Disabled). Unlike the SQL-database version of this update operation, this SQL-endpoint request body has no `auditActionsAndGroups` or `predicateExpression` field — for a SQL endpoint, action groups are set separately via the dedicated set-audit-actions-and-groups operation.
Response 200 OK returns the resulting `SqlAuditSettings` object (`state`, `retentionDays`, `auditActionsAndGroups`).
429 Too Many Requests returns a `Retry-After` header.

## Upstream change

The spec copy was brought to `sqlEndpoint/swagger.json` paths["/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+predicateExpression]`
- `response.variants[200].members[+predicateExpression]`
