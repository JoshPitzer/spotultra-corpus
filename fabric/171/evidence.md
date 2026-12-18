---
plane: Fabric
spotultra_id: "171"
operation_id: Items_UpdateCopyJob
capability: data-factory/copy-job/update
method: PATCH
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 171 — Items_UpdateCopyJob

## Spec source

`tools/sources/authoring/data-factory/actions/copy-job.json` — the operation located by `"x-spotultra-spotultra-id": "171"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/copy-job.json` (spec record)

"Updates the properties of the specified CopyJob." (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}"]["patch"].summary`)
"Permissions: The caller must have *read and write* permissions for the copy job." (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}"]["patch"].description`)
"Required Delegated Scopes: CopyJob.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/copyjob/items/update-copy-job

Microsoft Entra identities: user, service principal and managed identity callers are all supported.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}`.
Request body: `description` (string) holds the CopyJob's description, up to 256 characters; `displayName` (string) holds its display name, which has to satisfy the naming rules of the item type.
Responses: `200` returns a `CopyJob` object. A client that receives `429`, which signals that the service's rate limit has been exceeded, may send no further requests until as many seconds have elapsed as the `Retry-After` header in that response specifies. Other statuses use the common error codes `ItemNotFound` (no item matches the request) and `InvalidRequest` (the update request is not valid).
In the sample, the request body supplies new values for both `displayName` and `description`, and the response echoes the updated `displayName` and `description` together with `type`, `workspaceId` and `id`.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `copyJob.UpdateCopyJobRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs/{copyJobId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
