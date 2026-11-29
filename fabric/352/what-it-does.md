---
plane: Fabric
spotultra_id: "352"
operation_id: Tags_ApplyTags
capability: tags/item-tags/apply
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/applyTags
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 352 — Tags_ApplyTags

## Operation

POST `/v1/workspaces/{workspaceId}/items/{itemId}/applyTags` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation applies one or more existing tenant or domain tags to a single item within a workspace. The caller identifies the workspace and the item by their IDs, then supplies an array of tag IDs in the request body; the service attaches each of those tags to that item.

This is an item-scoped write: it changes the tag associations of exactly one item (for example, a notebook, lakehouse, or report), not a workspace as a whole and not multiple items in one call. The tags applied must already exist as tenant or domain tags before they can be applied here; this operation does not create new tags.

## What it returns or changes

On success the response is 200 OK with no body — the specified tags are now associated with the item. The request body accepts a single field, `tags`, an array of tag ID uuids; every tag ID in that array is applied to the target item. There are no optional parameters beyond the required `workspaceId`, `itemId`, and the `tags` array in the body.

## Who can call it and at what scope

The effect is scoped to a single item inside a single workspace, not tenant-wide. The caller must have the contributor role or higher on the workspace that contains the item. The required delegated scopes are `ItemMetadata.ReadWrite.All`, or the generic `Item.ReadWrite.All`, or a specific `<itemType>.ReadWrite.All` scope (for example `Notebook.ReadWrite.All`). Supported identities are user, service principal, and managed identity.

## Limitations

Maximum 25 requests per one minute per principal. A 429 response includes a `Retry-After` header indicating how long to wait before retrying. Documented error conditions include `ItemNotFound` (the item cannot be found), `EntityNotFound` (a supplied tag ID does not exist), and `InvalidInputs` (invalid input was provided).
