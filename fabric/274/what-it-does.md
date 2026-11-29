---
plane: Fabric
spotultra_id: "274"
operation_id: Items_GetEventSchemaSet
capability: event-schema-sets/event-schema-set/get
method: GET
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 274 — Items_GetEventSchemaSet

## Operation

GET `/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of a single, specific EventSchemaSet item, identified by its ID, within the specified workspace. EventSchemaSet is a Fabric item type, currently in Preview, that stores a set of event schemas. Unlike listing, which returns every EventSchemaSet in a workspace, this call targets exactly one item whose ID is already known and returns its current metadata.

## What it returns or changes

The response is a single `EventSchemaSet` object containing the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, applied `tags`, `defaultIdentity`, its `properties` (including the `oneLakeRootPath` for the item's OneLake root directory), and any `sensitivityLabel`. This is a read-only operation; it does not change tenant or workspace state.

## Who can call it and at what scope

Results are scoped to the specific item within the workspace identified in the request, not tenant-wide: the caller must have read permissions for the workspace. The required delegated scopes are Item.Read.All or Item.ReadWrite.All. Supported identities are user accounts; service principals and managed identities are not supported for this operation.

## Limitations

This API is part of a Preview release. A 429 response includes a `Retry-After` header. The `ItemNotFound` error occurs if the requested EventSchemaSet doesn't exist.
