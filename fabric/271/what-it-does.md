---
plane: Fabric
spotultra_id: "271"
operation_id: Items_ListEventSchemaSets
capability: event-schema-sets/event-schema-set/list
method: GET
path: /v1/workspaces/{workspaceId}/eventSchemaSets
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 271 — Items_ListEventSchemaSets

## Operation

GET `/v1/workspaces/{workspaceId}/eventSchemaSets` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns a list of the EventSchemaSet items that exist in a given workspace. EventSchemaSet is a Fabric item type, currently in Preview, that stores a set of event schemas; this call enumerates the EventSchemaSets present in the workspace rather than any one item's contents or definition.

By default the listing covers the workspace and its nested folders, but it can be scoped to a specific folder using the `rootFolderId` parameter, and the `recursive` parameter controls whether nested folders are included or only the specified folder. The operation supports pagination, returning a continuation token when more results remain.

## What it returns or changes

The response is an `EventSchemaSets` object containing a `value` array of `EventSchemaSet` entries. Each entry includes the item's `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, applied `tags`, `defaultIdentity`, its `properties` (which include the `oneLakeRootPath` for the item's OneLake root directory), and any `sensitivityLabel`. When more results are available, a `continuationToken` and `continuationUri` are included for retrieving subsequent pages. This is a read-only operation; it does not change tenant or workspace state.

## Who can call it and at what scope

Results are scoped to the workspace identified in the request, not tenant-wide: the caller must have a viewer workspace role on that workspace. The required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Supported identities are user accounts; service principals and managed identities are not supported for this operation.

## Limitations

This API is part of a Preview release. It supports pagination. A 429 response includes a `Retry-After` header indicating how long to wait before retrying. The `InvalidItemType` error can occur if an invalid item type is referenced.
