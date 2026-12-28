---
plane: Fabric
spotultra_id: "556"
operation_id: Items_UpdatePaginatedReport
capability: reports/paginated-reports/update
method: PATCH
path: /v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 556 — Items_UpdatePaginatedReport

## Spec source

`tools/sources/authoring/reports/actions/paginated-reports.json` — the operation located by `"x-spotultra-spotultra-id": "556"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/reports/actions/paginated-reports.json` (spec record)

"Updates the properties of the specified paginated report." (`paths["/v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}"]["patch"].summary`)
Permissions: "The caller must have *read and write* permissions for the paginated report." (`paths["/v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}"]["patch"].description`)
Required Delegated Scopes: "PaginatedReport.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}"]["patch"].description`)
Microsoft Entra supported identities: both "User" and "Service principal and Managed identities" (`paths["/v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}"]["patch"].description`) are listed as "Yes."
`workspaceId` (path, required, string uuid): "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}"]["patch"].parameters[0].description`)
`paginatedReportId` (path, required, string uuid): "The paginated report ID." (`paths["/v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}"]["patch"].parameters[1].description`)
Request body fields: `displayName` ("The paginated report display name. The display name must follow naming rules according to item type." (`definitions["paginatedReport.UpdatePaginatedReportRequest"].properties.displayName.description`)) and `description` ("The paginated report description. Maximum length is 256 characters." (`definitions["paginatedReport.UpdatePaginatedReportRequest"].properties.description.description`)).
Responses: 200 OK returns the updated `PaginatedReport`; 429 Too Many Requests returns a `Retry-After` header "indicating, in seconds, how long the client must wait before sending additional requests" (`paths["/v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}"]["patch"].responses["429"].description`); other status codes include the common error codes "ItemNotFound - The requested item was not found" (`paths["/v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}"]["patch"].responses.default.description`) and "InvalidRequest - Invalid update request." (`paths["/v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}"]["patch"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/paginatedreport/items/update-paginated-report

Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}`.
Sample request: `PATCH .../paginatedReports/{paginatedReportId}` with a body setting the optional string members `displayName` and `description` returns a 200 response echoing the updated `displayName`, `description`, `type`, `workspaceId`, and `id`.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `paginatedReport.UpdatePaginatedReportRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

On 2026-12-28 (UTC), in a development tenant, this operation was sent with `displayName` alone on
four paginated reports that had a description. Each answered 200 with an empty description, and a
later read of two of them showed it empty too. When `description` is left out, the stored
description is emptied. A description sent alone left the name as it was, and both sent together
were both stored.

## Upstream change

The spec copy was brought to `paginatedReport/swagger.json` paths["/workspaces/{workspaceId}/paginatedReports/{paginatedReportId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
