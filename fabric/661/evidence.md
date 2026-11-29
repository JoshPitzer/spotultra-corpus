---
plane: Fabric
spotultra_id: "661"
operation_id: SQLAuditSettings_GetSQLAuditSettings
capability: warehouse/sql-audit-settings/get
method: GET
path: /v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 661 — SQLAuditSettings_GetSQLAuditSettings

## Spec source

`tools/sources/authoring/warehouse/actions/sql-audit-settings.json` — the operation located by `"x-spotultra-spotultra-id": "661"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/warehouse/actions/sql-audit-settings.json` (spec record)

Summary: "Returns the settings associated with the warehouse." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit"]["get"].summary`)
Permissions: "The caller must have *reader* or higher item permission." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit"]["get"].description`)
Required Delegated Scopes: "Warehouse.Read.All or Warehouse.ReadWrite.All or Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit"]["get"].description`)
URI parameters: `itemId` (path, required, uuid) — "The item ID." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit"]["get"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit"]["get"].parameters[0].description`)
Responses: 200 OK returns a `SqlAuditSettings` object; 429 Too Many Requests — rate limit exceeded, `Retry-After` header returned; Other status codes — common error code `ItemNotFound` ("The requested item was not found." (`paths["/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit"]["get"].responses.default.description`)).
`SqlAuditSettings`: "The current state of audit settings for an item" (`definitions["common.SqlAuditSettings"].description`)
`retentionDays`: "Retention days. 0 indicates indefinite retention period." (`definitions["common.SqlAuditSettings"].properties.retentionDays.description`)
`AuditSettingsState` value `Enabled`: "Enable the SQL audit." (`definitions["common.AuditSettingsState"]["x-ms-enum"].values[0].description`)
`AuditSettingsState` value `Disabled`: "Disable the SQL audit." (`definitions["common.AuditSettingsState"]["x-ms-enum"].values[1].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/warehouse/sql-audit-settings/get-sql-audit-settings

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit`
Sample response body: a JSON object that contains `state` (string), `retentionDays` (integer) and `auditActionsAndGroups` (an array of strings), all three always present per the contract.
`SqlAuditSettings` definition: an item's current audit settings, with fields `auditActionsAndGroups` (string[], listing audit actions and groups), `retentionDays` (integer; 0 means the retention period is indefinite) and `state` (an `AuditSettingsState` value). `AuditSettingsState` values: `Enabled` turns the SQL audit on and `Disabled` turns it off.

## Upstream change

The spec copy was brought to `warehouse/swagger.json` paths["/workspaces/{workspaceId}/warehouses/{itemId}/settings/sqlAudit"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+predicateExpression]`
