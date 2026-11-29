---
plane: Fabric
spotultra_id: "493"
operation_id: Items_UpdateMountedDataFactory
capability: data-factory/mounted-data-factory/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 493 — Items_UpdateMountedDataFactory

## Operation

PATCH `/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation updates the properties of one specific mounted data factory item, identified by its item ID within a workspace. It changes surface-level item metadata — the display name and/or description — rather than the underlying Azure Data Factory resource reference the item points at.

## What it returns or changes

The request body accepts `displayName` (must follow item-type naming rules) and `description` (up to 256 characters), both optional; only the fields supplied are changed. On success the tenant state change is that the named mounted data factory's display name and/or description are updated, and the response returns the updated `MountedDataFactory` object with its current properties.

## Who can call it and at what scope

The effect is scoped to the single mounted data factory item named in the request within its workspace — no other items are affected. The caller must have both read and write permissions for that mounted data factory. The required delegated scopes are MountedDataFactory.ReadWrite.All or Item.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded it returns HTTP 429 with a `Retry-After` header. If the specified item does not exist, the call fails with `ItemNotFound`; a malformed update request fails with `InvalidRequest`. No preview, beta, or plan-tier restriction is stated.
