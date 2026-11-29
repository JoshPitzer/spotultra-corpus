---
plane: Fabric
spotultra_id: "382"
operation_id: Tags_UnapplyTags
capability: tags/item-tags/unapply
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/unapplyTags
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 382 — Tags_UnapplyTags

## Spec source

`tools/sources/authoring/tags/actions/item-tags.json` — the operation located by `"x-spotultra-spotultra-id": "382"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tags/actions/item-tags.json` (spec record)

Permissions: the caller must have contributor or higher role on the workspace. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/unapplyTags"]["post"].description`)
Limitations: maximum 25 requests per one minute per principal. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/unapplyTags"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/tags/unapply-tags

Unapply tags from an item. (Core service, API version v1.)
Required Delegated Scopes: ItemMetadata.ReadWrite.All, or the generic scope Item.ReadWrite.All, or a specific scope such as *itemType*.ReadWrite.All (for example, Notebook.ReadWrite.All).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/unapplyTags`.
Request body `UnapplyTagsRequest`: `tags` — required array of tag ID uuids.
Responses: 200 OK — Tags were unapplied successfully (no body). 429 Too Many Requests returns a `Retry-After` header. Other status codes: `ItemNotFound` (server cannot find the requested item), `EntityNotFound` (tag ID does not exist), `InvalidInputs` (invalid input was provided).
Sample request removes an array of tag ID uuids from a specific item within a specific workspace.
