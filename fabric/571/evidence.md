---
plane: Fabric
spotultra_id: "571"
operation_id: Items_UpdateReport
capability: reports/reports/update
method: PATCH
path: /v1/workspaces/{workspaceId}/reports/{reportId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 571 — Items_UpdateReport

## Spec source

`tools/sources/authoring/reports/actions/reports.json` — the operation located by `"x-spotultra-spotultra-id": "571"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/reports.json` (spec record)

Updates the properties of the specified report. (`paths["/v1/workspaces/{workspaceId}/reports/{reportId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the report. (`paths["/v1/workspaces/{workspaceId}/reports/{reportId}"]["patch"].description`)
Request Body (`UpdateReportRequest`): `displayName` (optional, string) — "The report display name. The display name must follow naming rules according to item type." (`definitions["report.CreateReportRequest"].properties.displayName.description`); `description` (optional, string, max 256 characters). Neither field is marked required in this request body, unlike `CreateReportRequest`, and no `definition` field is present in this request body at all.

### https://learn.microsoft.com/en-us/rest/api/fabric/report/items/update-report

Required Delegated Scopes: `Report.ReadWrite.All` or `Item.ReadWrite.All`.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/reports/{reportId}`.
URI parameters: `workspaceId` (path, required, uuid); `reportId` (path, required, uuid).
Response: 200 OK returns the updated `Report` object. 429 Too Many Requests returns a `Retry-After` header. Other documented error codes: `ItemNotFound`, `InvalidRequest` (invalid update request).

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `report.UpdateReportRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `report/swagger.json` paths["/workspaces/{workspaceId}/reports/{reportId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
