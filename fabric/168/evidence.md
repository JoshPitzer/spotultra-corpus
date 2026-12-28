---
plane: Fabric
spotultra_id: "168"
operation_id: Items_CreateCopyJob
capability: data-factory/copy-job/create
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 168 — Items_CreateCopyJob

## Spec source

`tools/sources/authoring/data-factory/actions/copy-job.json` — the operation located by `"x-spotultra-spotultra-id": "168"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/copy-job.json` (spec record)

"Creates a CopyJob in the specified workspace. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/copyJobs"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/copyJobs"]["post"].description`)

"Permissions — The caller must have a *contributor* workspace role." (`paths["/v1/workspaces/{workspaceId}/copyJobs"]["post"].description`)

"Required Delegated Scopes — CopyJob.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/copyJobs"]["post"].description`)

"Limitations — To create a CopyJob the workspace must be on a supported Fabric capacity. For more information see: Microsoft Fabric license types." (`paths["/v1/workspaces/{workspaceId}/copyJobs"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/copyjob/items/create-copy-job

The CopyJob definition article covers how to create a CopyJob that carries a public definition.

Supported Microsoft Entra identities: users, service principals and managed identities can all call this API.

Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/copyJobs`.

Request Body fields: `displayName` (required), which has to follow the naming rules for its item type; `definition` (`CopyJobDefinition`, optional), the CopyJob's public definition; `description` (optional), at most 256 characters long; `folderId` (optional, uuid), where omitting it or passing null makes the workspace itself the CopyJob's folder; `sensitivityLabelSettings` (optional), the CopyJob's sensitivity-label configuration.

Responses table: 201 Created returns the newly created `CopyJob`; 202 Accepted means the request was accepted and CopyJob provisioning is still running, with `Location`, `x-ms-operation-id` and `Retry-After` headers; 429 Too Many Requests signals an exceeded service rate limit and carries a `Retry-After` header; other status codes carry a common error code — `InvalidItemType` (the item type is not valid), `ItemDisplayNameAlreadyInUse` (another item already uses that display name) or `CorruptedPayload` (the supplied payload is corrupted).

Two documented examples for `POST /v1/workspaces/{workspaceId}/copyJobs`: a body with only `displayName` (string, required) and `description` (string, optional), and one that also carries the optional public `definition`, whose `parts` array holds a `copyjob-content.json` part and a `.platform` part, each with `path`, a base64-encoded `payload` and `payloadType` (`InlineBase64`).

## Upstream change

The spec copy was brought to `copyJob/swagger.json` paths["/workspaces/{workspaceId}/copyJobs"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`, and no item was left. With `definition.format` left out, creates succeeded.

On 2026-12-27 (UTC), in a development tenant, a create was refused with 400 `UnknownError`. About a minute later the same name was refused with 409 `ItemDisplayNameNotAvailableYet` and `Retry-After` 20, while no item had that name. On 2026-12-28, after another refused create, it took two waits of 20 seconds until the name was accepted, about a minute after the refusal.
