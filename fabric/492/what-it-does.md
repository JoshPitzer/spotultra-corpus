---
plane: Fabric
spotultra_id: "492"
operation_id: Items_GetMountedDataFactory
capability: data-factory/mounted-data-factory/get
method: GET
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 492 — Items_GetMountedDataFactory

## Operation

GET `/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the properties of one specific mounted data factory item, identified by its item ID within a given workspace. It is used once the caller already knows which mounted data factory they want, rather than browsing the full set for a workspace.

## What it returns or changes

The response is a single `MountedDataFactory` object, with fields including `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`. This is a read-only operation; no tenant state changes.

## Who can call it and at what scope

The result is scoped to the single mounted data factory item named in the request within its workspace — it does not return information about other items. The caller must have read permissions for that specific mounted data factory. The required delegated scopes are MountedDataFactory.Read.All, MountedDataFactory.ReadWrite.All, Item.Read.All, or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded it returns HTTP 429 with a `Retry-After` header. If the specified item does not exist, the call fails with the `ItemNotFound` error code. No preview, beta, or plan-tier restriction is stated.
