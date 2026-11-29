---
plane: Fabric
spotultra_id: "352"
operation_id: Tags_ApplyTags
capability: tags/item-tags/apply
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/applyTags
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 352 — Tags_ApplyTags

## Spec source

`tools/sources/authoring/tags/actions/item-tags.json` — the operation located by `"x-spotultra-spotultra-id": "352"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/tags/actions/item-tags.json` (spec record)

Permissions: the caller must have contributor or higher role on the workspace. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/applyTags"]["post"].description`)
Limitations: maximum 25 requests per one minute per principal. (`paths["/v1/workspaces/{workspaceId}/items/{itemId}/applyTags"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/core/tags/apply-tags

Apply tags on an item. (Core service, API version v1.)
Required Delegated Scopes: ItemMetadata.ReadWrite.All, or the generic scope Item.ReadWrite.All, or a specific scope such as *itemType*.ReadWrite.All (for example, Notebook.ReadWrite.All).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/items/{itemId}/applyTags`.
Request body `ApplyTagsRequest`: `tags` — required array of tag ID uuids.
Responses: 200 OK — Tags were applied successfully (no body). 429 Too Many Requests returns a `Retry-After` header. Other status codes: `ItemNotFound` (server cannot find the requested item), `EntityNotFound` (tag ID does not exist), `InvalidInputs` (invalid input was provided).
Sample request applies an array of tag ID uuids to a specific item within a specific workspace.
