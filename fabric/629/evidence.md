---
plane: Fabric
spotultra_id: "629"
operation_id: SQLAuditSettings_GetSQLAuditSettings
capability: sql/sql-audit-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 629 — SQLAuditSettings_GetSQLAuditSettings

## Spec source

`tools/sources/authoring/sql/actions/sql-audit-settings.json` — the operation located by `"x-spotultra-spotultra-id": "629"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/sql/actions/sql-audit-settings.json` (spec record)

Permissions: "The caller must have *reader* or higher item permission." (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit"]["get"].description`)
URI parameters: `itemId` (path, required, uuid) — "The item ID." (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit"]["get"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit"]["get"].parameters[0].description`)
Other status codes: `ItemNotFound` — "The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit"]["get"].responses.default.description`)

### https://github.com/MicrosoftDocs/fabric-docs/blob/117562257ca0b91d0b8002314ea1e0288c9b85b9/docs/data-warehouse/configure-sql-audit-logs.md

This Microsoft-published reference page names the governed resource "SQL endpoint" throughout its title, service label, description, and delegated-scope family (`SQLEndpoint.*`) — not "warehouse" or `Warehouse.*`. This confirms the operation governs SQL endpoint audit settings for a Fabric item of type `sqlEndpoints`, distinct from the SQL database audit-settings operations in this same inventory (ids 623/624) and from the separately documented Warehouse audit-settings resource at `/v1/workspaces/{workspaceId}/warehouses/{warehouseId}/settings/sqlAudit` (see "Configure SQL Audit Logs in Fabric Data Warehouse," https://learn.microsoft.com/en-us/fabric/data-warehouse/configure-sql-audit-logs), which is not this operation's path and is outside this inventory.

### https://learn.microsoft.com/en-us/rest/api/fabric/sqlendpoint/sql-audit-settings/get-sql-audit-settings

Service: SQLEndpoint. API Version: v1.
This call fetches a SQL endpoint's settings.
Required Delegated Scopes: `SQLEndpoint.Read.All` or `SQLEndpoint.ReadWrite.All` or `Item.Read.All` or `Item.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit`.
Response 200 OK returns a `SqlAuditSettings` object: `state` (Enabled/Disabled), `retentionDays` (0 indicates indefinite retention), `auditActionsAndGroups` (string array). Unlike the SQL-database version of this settings object, this SQL-endpoint response schema has no `predicateExpression` or `storageEndpoint` field.
429 Too Many Requests returns a `Retry-After` header.

## Upstream change

The spec copy was brought to `sqlEndpoint/swagger.json` paths["/workspaces/{workspaceId}/sqlEndpoints/{itemId}/settings/sqlAudit"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+predicateExpression]`
