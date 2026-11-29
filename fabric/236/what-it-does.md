---
plane: Fabric
spotultra_id: "236"
operation_id: Items_ListDigitalTwinBuilders
capability: ontologies/digital-twin-builder/list
method: GET
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 236 — Items_ListDigitalTwinBuilders

## Operation

GET `/v1/workspaces/{workspaceId}/digitaltwinbuilders` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the list of Digital Twin Builder items that exist in a given Fabric workspace. Digital Twin Builder is a Fabric item type used to model real-world entities and their relationships as an ontology, so this call is the way to discover which ontology items already exist in a workspace rather than inspecting any one of them in detail. It is a plain read: it does not create, modify, or remove any item.

The workspace to search is identified by the `workspaceId` path parameter. By default the listing walks the workspace's folder hierarchy: the optional `recursive` query parameter controls whether items in nested folders are included (true, the default) or only items directly in the target folder (false), and the optional `rootFolderId` query parameter scopes the search to a specific folder instead of the workspace root. Because results can span many items, the operation supports pagination through an optional `continuationToken` query parameter.

## What it returns or changes

A successful call returns `200 OK` with a `DigitalTwinBuilders` object: a `value` array where each entry is a `DigitalTwinBuilder` item carrying its `id`, `displayName`, `description`, `type` (`DigitalTwinBuilder`), `workspaceId`, `folderId`, any applied `tags`, `defaultIdentity`, and `sensitivityLabel`. When more results remain, the response also includes a `continuationToken` and `continuationUri` for retrieving the next page. This is a read-only call — no tenant state changes.

## Who can call it and at what scope

Results are scoped to the single workspace named in the path, not tenant-wide. The caller must have at least a *viewer* workspace role. The required delegated scopes are Workspace.Read.All or Workspace.ReadWrite.All. Only the user identity is supported for this call; service principals and managed identities are not.

## Limitations

Digital Twin Builder is noted as a Preview item type. A `429` response includes a `Retry-After` header when the service rate limit is exceeded. The common error code `InvalidItemType` can be returned. Service principal and managed identity callers are not supported for this operation.
