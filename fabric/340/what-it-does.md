---
plane: Fabric
spotultra_id: "340"
operation_id: Items_UpdateGraphQuerySet
capability: graph/graph-queryset/update
method: PATCH
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 340 — Items_UpdateGraphQuerySet

## Operation

PATCH `/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the item-level properties of an existing graph queryset — its display name and its description — identified by its workspace ID and item ID. It does not touch the graph queryset's query or graph content; it only changes the metadata describing the item.

## What it returns or changes

It changes tenant state: the named graph queryset's displayName and/or description are updated to the values supplied in the request body. On success it returns the updated GraphQuerySet, including its item ID, the new display name and description, item type, and workspace ID. Both `displayName` and `description` are optional in the request; only the fields supplied are changed, and description has a maximum length of 256 characters.

## Who can call it and at what scope

This is a write: it changes tenant state (item metadata) within the target workspace. Effects are scoped to that one workspace, not tenant-wide. The caller must have *read and write* permissions for the workspace. The required delegated scope is Item.ReadWrite.All. Both a user and a service principal or managed identity can call this operation.

## Limitations

If the service rate limit is exceeded, it returns a 429 response with a `Retry-After` header. Error codes include ItemNotFound if the item doesn't exist, and InvalidRequest for an invalid update request. A GraphQuerySet that has no definition (one created without a definition and never given one) can't be updated: the service refuses with 400 `GraphQuerySetPayloadEmpty`. Give it a definition first with Fabric 342, or create it with one through Fabric 337. No preview/beta flag or plan restriction is stated.
