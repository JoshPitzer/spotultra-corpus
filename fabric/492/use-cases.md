---
plane: Fabric
spotultra_id: "492"
operation_id: Items_GetMountedDataFactory
capability: data-factory/mounted-data-factory/get
method: GET
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 492 — Items_GetMountedDataFactory

## 1. Confirming a mounted data factory's current details

Someone has the ID of a mounted data factory from an earlier listing and wants to double-check its display name and description before referencing it in documentation. They call this operation with the workspace ID and item ID to retrieve its current properties.

## 2. Verifying an item still exists before acting on it

Before updating or deleting a mounted data factory, a caller wants to confirm the item ID is still valid and points at the expected item. They call this operation first to fetch its properties and confirm.

## 3. Checking which folder a mounted data factory lives in

An administrator wants to know which folder a particular mounted data factory has been organized into, without listing the entire workspace. They call this operation with its item ID and inspect the `folderId` field in the response.
