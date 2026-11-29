---
plane: Fabric
spotultra_id: "573"
operation_id: Items_UpdateReportDefinition
capability: reports/reports/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/reports/{reportId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 573 — Items_UpdateReportDefinition

## Spec source

`tools/sources/authoring/reports/actions/reports.json` — the operation located by `"x-spotultra-spotultra-id": "573"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/reports.json` (spec record)

"Updating the report's definition, does not affect its sensitivity label." (`paths["/v1/workspaces/{workspaceId}/reports/{reportId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the report. (`paths["/v1/workspaces/{workspaceId}/reports/{reportId}/updateDefinition"]["post"].description`)
URI parameters: `workspaceId` (path, required, uuid); `reportId` (path, required, uuid); `updateMetadata` (query, optional, boolean) — "When set to true and the .platform file is provided as part of the definition, the item's metadata is updated using the metadata in the .platform file." (`paths["/v1/workspaces/{workspaceId}/reports/{reportId}/updateDefinition"]["post"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/report/items/update-report-definition

Overrides the definition for the specified report. This API supports long running operations (LRO).
Required Delegated Scopes: `Report.ReadWrite.All` or `Item.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/reports/{reportId}/updateDefinition`, with optional query parameter `updateMetadata`.
Request Body: `definition` (True, `ReportDefinition`) — the report's new public definition, with a `parts` array of path/payload/payloadType entries.
Responses: 200 OK on success (no body). 202 Accepted indicates the update is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers. 429 Too Many Requests returns a `Retry-After` header. Other documented error codes: `OperationNotSupportedForItem`, `CorruptedPayload`.
The request body in this operation contains ONLY a `definition` field — no `displayName` or `description` fields are present here, unlike `UpdateReportRequest` used by the basic update operation.
