---
plane: Fabric
spotultra_id: "339"
operation_id: Items_GetGraphQuerySet
capability: graph/graph-queryset/get
method: GET
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 339 — Items_GetGraphQuerySet

## Operation

GET `/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific graph queryset, identified by its workspace ID and its own item ID. It's the way to look up the current state of a graph queryset you've already identified, rather than scanning the whole workspace for it.

## What it returns or changes

It returns the graph queryset's item ID, display name, description, item type, workspace ID, folder ID, any applied tags, its default identity, and its sensitivity label if one is set. It changes nothing; it's a read.

## Who can call it and at what scope

Results are scoped to the caller and to the single item requested within its workspace, not tenant-wide. The caller must have *read* permissions for the workspace. The required delegated scope is Item.Read.All or Item.ReadWrite.All. Both a user and a service principal or managed identity can call this operation.

## Limitations

If the service rate limit is exceeded, it returns a 429 response with a `Retry-After` header. If the item isn't found, it returns an ItemNotFound error. No preview/beta flag or plan restriction is stated.
