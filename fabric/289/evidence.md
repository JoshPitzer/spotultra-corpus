---
plane: Fabric
spotultra_id: "289"
operation_id: Items_UpdateEventstream
capability: eventstream/eventstream/update
method: PATCH
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 289 — Items_UpdateEventstream

## Spec source

`tools/sources/authoring/eventstream/actions/eventstream.json` — the operation located by `"x-spotultra-spotultra-id": "289"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/eventstream.json` (spec record)

"Updates the properties of the specified eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}"]["patch"].summary`)
"## Permissions — The caller must have *read and write* permissions for the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}"]["patch"].description`)
"## Required Delegated Scopes — Eventstream.ReadWrite.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/items/update-eventstream

Supported Microsoft Entra identities: user, service principal and managed identity.
Request body fields: `description` (string), the eventstream's description, limited to 256 characters; `displayName` (string), the eventstream's display name, which has to satisfy the naming rules for its item type.
A 200 OK response carries the `Eventstream` object as updated.
429 Too Many Requests signals that the service rate limit was hit; the response includes a `Retry-After` header.
Other status codes include the common error codes `ItemNotFound`, when the item does not exist, and `InvalidRequest`, when the update request is not valid.

## Upstream change

The spec copy was brought to `eventstream/swagger.json` paths["/workspaces/{workspaceId}/eventstreams/{eventstreamId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
