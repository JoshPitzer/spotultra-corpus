---
plane: Fabric
spotultra_id: "572"
operation_id: Items_GetReportDefinition
capability: reports/reports/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/reports/{reportId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 572 — Items_GetReportDefinition

## Spec source

`tools/sources/authoring/reports/actions/reports.json` — the operation located by `"x-spotultra-spotultra-id": "572"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/reports.json` (spec record)

"When you get a report's public definition, the sensitivity label is not a part of the definition." (`paths["/v1/workspaces/{workspaceId}/reports/{reportId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the report. (`paths["/v1/workspaces/{workspaceId}/reports/{reportId}/getDefinition"]["post"].description`)
Limitations: "This API is blocked for a report with an encrypted sensitivity label." (`paths["/v1/workspaces/{workspaceId}/reports/{reportId}/getDefinition"]["post"].description`)
URI parameters: `workspaceId` (path, required, uuid); `reportId` (path, required, uuid); `format` (query, optional, string) — "The format of the report public definition." (`paths["/v1/workspaces/{workspaceId}/reports/{reportId}/getDefinition"]["post"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/report/items/get-report-definition

Returns the specified report public definition. This API supports long running operations (LRO).
Required Delegated Scopes: `Report.ReadWrite.All` or `Item.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/reports/{reportId}/getDefinition`, with optional query parameter `format`.
Response: 200 OK returns a `ReportDefinitionResponse` containing a `definition` (a `ReportDefinition` with a `parts` array, each part having `path`, `payload`, `payloadType`). 202 Accepted indicates retrieval is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers. 429 Too Many Requests returns a `Retry-After` header. Other documented error code: `OperationNotSupportedForItem`.
The sample 200 response returns a `definition` whose always-present `parts` array holds a `report.json` part, a `definition.pbir` part and a `.platform` part, each with a string `path`, a base64 string `payload`, and a `payloadType`.

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
