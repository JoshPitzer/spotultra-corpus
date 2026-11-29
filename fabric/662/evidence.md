---
plane: Fabric
spotultra_id: "662"
operation_id: SQLAuditSettings_UpdateSQLAuditSettings
capability: warehouse/sql-audit-settings/update
method: PATCH
path: /v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 662 — SQLAuditSettings_UpdateSQLAuditSettings

## Spec source

`tools/sources/authoring/warehouse/actions/sql-audit-settings.json` — the operation located by `"x-spotultra-spotultra-id": "662"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/sql-audit-settings.json` (spec record)

Summary: "Update settings associated with the warehouse." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit"]["patch"].summary`)
Permissions: "The caller must have *audit* item permission." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit"]["patch"].description`)
Required Delegated Scopes: "Item.Audit.All" (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit"]["patch"].description`)
URI parameters: `itemId` (path, required, uuid) — "The item ID." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit"]["patch"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit"]["patch"].parameters[0].description`)
Responses: 200 OK returns the updated `SqlAuditSettings` object; 429 Too Many Requests — rate limit exceeded, `Retry-After` header returned; Other status codes — common error code `ItemNotFound` ("The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit"]["patch"].responses.default.description`)).
`AuditSettingsState` values: `Enabled` ("Enable the SQL audit." (`definitions["common.AuditSettingsState"]["x-ms-enum"].values[0].description`)) and `Disabled` ("Disable the SQL audit." (`definitions["common.AuditSettingsState"]["x-ms-enum"].values[1].description`)).
`SqlAuditSettings` (the returned, updated object) fields: `auditActionsAndGroups` (string[]), `retentionDays` (integer — "0 indicates indefinite retention period." (`definitions["common.SqlAuditSettings"].properties.retentionDays.description`)), `state` (`AuditSettingsState`).

### https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/sql-audit-settings/update-sql-audit-settings

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit`
Request body (`SqlAuditSettingsUpdate`, the payload for changing audit settings): `retentionDays` (integer, default 0, the retention period in days); `state` (`AuditSettingsState`, the type that expresses whether auditing is on or off).
Sample request body: a JSON object that sets the optional `state` (string, one of `Enabled` or `Disabled`) and the optional `retentionDays` (integer).

## Upstream change

The spec copy was brought to `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `body.members[+predicateExpression]`
- `response.variants[200].members[+predicateExpression]`
