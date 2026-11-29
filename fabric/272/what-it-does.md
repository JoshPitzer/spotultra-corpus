---
plane: Fabric
spotultra_id: "272"
operation_id: Items_CreateEventSchemaSet
capability: event-schema-sets/event-schema-set/create
method: POST
path: /v1/workspaces/{workspaceId}/eventSchemaSets
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 272 — Items_CreateEventSchemaSet

## Operation

POST `/v1/workspaces/{workspaceId}/eventSchemaSets` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a new EventSchemaSet item in the specified workspace. EventSchemaSet is a Fabric item type, currently in Preview, that stores a set of event schemas. A new EventSchemaSet can be created empty (with just a display name and optional description) or with a public definition supplied up front, which populates the item's underlying files at creation time.

Because provisioning an item can take time, this operation supports long running operations: the service may respond immediately with the created item, or it may accept the request and report that provisioning is still in progress, in which case the response includes tracking information for the operation.

## What it returns or changes

On success, this operation adds a new EventSchemaSet item to the workspace. A successful synchronous response (201) returns the created `EventSchemaSet` object, including its generated `id`, `displayName`, `description`, `type`, `workspaceId`, and `sensitivityLabel`. If provisioning takes longer, a 202 response is returned instead, with `Location` and `x-ms-operation-id` headers that let the caller track the operation's progress, plus a `Retry-After` header. The request body accepts `displayName` (required), and optionally `definition` (the item's public definition, made up of file parts), `description` (up to 256 characters), and `sensitivityLabelSettings`.

## Who can call it and at what scope

This operation's effect is scoped to the workspace identified in the request, not tenant-wide: the caller must have a contributor workspace role on that workspace. The required delegated scope is Item.ReadWrite.All. Supported identities are user accounts; service principals and managed identities are not supported for this operation.

## Limitations

This API is part of a Preview release. It supports long running operations, so creation may not complete synchronously. To create an EventSchemaSet, the workspace must be on a supported Fabric capacity. A 429 response includes a `Retry-After` header. Errors include `InvalidItemType`, `ItemDisplayNameAlreadyInUse` (the display name is already used in the workspace), `CorruptedPayload` (the supplied definition payload is corrupted), and `WorkspaceItemsLimitExceeded` (the workspace has reached its item limit).
