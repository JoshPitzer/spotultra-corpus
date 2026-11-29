---
plane: Fabric
spotultra_id: "570"
operation_id: Items_GetReport
capability: reports/reports/get
method: GET
path: /v1/workspaces/{workspaceId}/reports/{reportId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 570 — Items_GetReport

## Spec source

`tools/sources/authoring/reports/actions/reports.json` — the operation located by `"x-spotultra-spotultra-id": "570"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/reports.json` (spec record)

Returns properties of the specified report. (`paths["/v1/workspaces/{workspaceId}/reports/{reportId}"]["get"].summary`)
Permissions: the caller must have *read* permissions for the report. (`paths["/v1/workspaces/{workspaceId}/reports/{reportId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/report/items/get-report

Required Delegated Scopes: `Report.Read.All` or `Report.ReadWrite.All` or `Item.Read.All` or `Item.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/reports/{reportId}`.
URI parameters: `workspaceId` (path, required, uuid); `reportId` (path, required, uuid).
Response: 200 OK returns a `Report` object. 429 Too Many Requests returns a `Retry-After` header. Other documented error code: `ItemNotFound` (the requested item was not found).
Sample response fields: `displayName`, `description`, `type`, `workspaceId`, `id`, `sensitivityLabel`.

## Upstream change

The spec copy was brought to `report/swagger.json` paths["/workspaces/{workspaceId}/reports/{reportId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
