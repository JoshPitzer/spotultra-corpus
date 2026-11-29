---
plane: Fabric
spotultra_id: "170"
operation_id: Items_GetCopyJob
capability: data-factory/copy-job/get
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 170 — Items_GetCopyJob

## Spec source

`tools/sources/authoring/data-factory/actions/copy-job.json` — the operation located by `"x-spotultra-spotultra-id": "170"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/copy-job.json` (spec record)

"Returns properties of the specified CopyJob." (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}"]["get"].summary`)
"Permissions: The caller must have *read* permissions for the copy job." (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}"]["get"].description`)
"Required Delegated Scopes: CopyJob.Read.All or CopyJob.ReadWrite.All or Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}"]["get"].description`)
URI parameters: `copyJobId` (path, required, uuid) — "The CopyJob ID." (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}"]["get"].parameters[1].description`); `workspaceId` (path, required, uuid) — "The workspace ID." (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}"]["get"].parameters[0].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/copyjob/items/get-copy-job

Supported Microsoft Entra identities: user, service principal and managed identity.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}`.
Responses: 200 OK returns the `CopyJob`; 429 Too Many Requests returns an `ErrorResponse` once the service's rate limit has been exceeded, and a client receiving it may send no further requests until as many seconds have elapsed as that response's `Retry-After` header specifies; other status codes return an `ErrorResponse`, with `ItemNotFound` as a common error code when the item does not exist.
`CopyJob` object fields (Definitions section): `defaultIdentity` (Principal: `EntireTenantPrincipal`, `GroupPrincipal`, `ServicePrincipalPrincipal`, `ServicePrincipalProfilePrincipal`, or `UserPrincipal`), the item's default identity; `description` (string), the item's description; `displayName` (string), its display name; `folderId` (string, uuid), the ID of its folder; `id` (string, uuid), the item's ID; `sensitivityLabel` (`SensitivityLabel`), its sensitivity label; `tags` (`ItemTag[]`), the tags applied to it; `type` (`ItemType`), the kind of item; `workspaceId` (string, uuid), the ID of its workspace.
Sample response body confirms the returned shape: `id`, `displayName`, `description`, `type`, `workspaceId`, `sensitivityLabel`.

## Upstream change

The spec copy was brought to `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
