---
plane: Fabric
spotultra_id: "286"
operation_id: Items_CreateEventstream
capability: eventstream/eventstream/create
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 286 — Items_CreateEventstream

## Spec source

`tools/sources/authoring/eventstream/actions/eventstream.json` — the operation located by `"x-spotultra-spotultra-id": "286"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/eventstream.json` (spec record)

"Creates an eventstream in the specified workspace. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/eventstreams"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/eventstreams"]["post"].description`)
"To create eventstream with definition, refer to Eventstream definition." (`paths["/v1/workspaces/{workspaceId}/eventstreams"]["post"].description`)
"## Permissions — The caller must have a *contributor* workspace role." (`paths["/v1/workspaces/{workspaceId}/eventstreams"]["post"].description`)
"## Required Delegated Scopes — Eventstream.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/eventstreams"]["post"].description`)
"## Limitations — To create an eventstream the workspace must be on a supported Fabric capacity." (`paths["/v1/workspaces/{workspaceId}/eventstreams"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/items/create-eventstream

Microsoft Entra identities: user, service principal and managed identity callers are all supported.
Request body: `displayName` (string, required) names the eventstream; `definition` (`EventstreamDefinition`) supplies its public definition; `description` (string) is limited to 256 characters; `folderId` (uuid) picks the folder, and when it is missing or null the workspace itself serves as the eventstream's folder; `sensitivityLabelSettings` (`SensitivityLabelSettings`) sets the eventstream's sensitivity label options.
`201` means the eventstream was created, and the body is an `Eventstream` object.
`202` means the request was taken and the eventstream is still being provisioned; the response carries `Location`, `x-ms-operation-id` and `Retry-After` headers.
Other statuses use the common error codes `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload` and `WorkspaceItemsLimitExceeded`.

## Upstream change

The spec copy was brought to `eventstream/swagger.json` paths["/workspaces/{workspaceId}/eventstreams"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`, and no item was left. With `definition.format` left out, creates succeeded.
