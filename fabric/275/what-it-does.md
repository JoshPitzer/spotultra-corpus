---
plane: Fabric
spotultra_id: "275"
operation_id: Items_UpdateEventSchemaSet
capability: event-schema-sets/event-schema-set/update
method: PATCH
path: /v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 275 — Items_UpdateEventSchemaSet

## Operation

PATCH `/v1/workspaces/{workspaceId}/eventSchemaSets/{eventSchemaSetId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of a specific, already-existing EventSchemaSet item, identified by its ID, within the specified workspace. EventSchemaSet is a Fabric item type, currently in Preview, that stores a set of event schemas. This call changes the item's descriptive metadata; it does not touch the item's underlying content or definition files.

## What it returns or changes

The request body accepts `displayName` and `description` (up to 256 characters), either or both of which can be supplied to change the item's metadata. On success, the operation updates the targeted EventSchemaSet's display name and/or description and returns the updated `EventSchemaSet` object, reflecting the new values along with the item's other current properties.

## Who can call it and at what scope

This operation's effect is scoped to the specific item within the workspace identified in the request, not tenant-wide: the caller must have read and write permissions for the workspace. The required delegated scope is Item.ReadWrite.All. Supported identities are user accounts; service principals and managed identities are not supported for this operation.

## Limitations

This API is part of a Preview release. A 429 response includes a `Retry-After` header. Errors include `ItemNotFound` (the item doesn't exist) and `InvalidRequest` (the update request is invalid).
