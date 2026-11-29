---
plane: Fabric
spotultra_id: "288"
operation_id: Items_GetEventstream
capability: eventstream/eventstream/get
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 288 — Items_GetEventstream

## Spec source

`tools/sources/authoring/eventstream/actions/eventstream.json` — the operation located by `"x-spotultra-spotultra-id": "288"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventstream/actions/eventstream.json` (spec record)

"Returns properties of the specified eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}"]["get"].summary`)
"## Permissions — The caller must have *read* permissions for the eventstream." (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}"]["get"].description`)
"## Required Delegated Scopes — Eventstream.Read.All or Eventstream.ReadWrite.All or Item.Read.All or Item.ReadWrite.All" (`paths["/v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventstream/items/get-eventstream

Supported Microsoft identities: users, service principals and managed identities.
`200 OK` returns an `Eventstream` object with the fields `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity` and `sensitivityLabel`.
`429 Too Many Requests` signals that the rate limit was exceeded; the response carries a `Retry-After` header.
Other status codes use common error codes such as `ItemNotFound`, meaning no item matches the request.

## Upstream change

The spec copy was brought to `eventstream/swagger.json` paths["/workspaces/{workspaceId}/eventstreams/{eventstreamId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
