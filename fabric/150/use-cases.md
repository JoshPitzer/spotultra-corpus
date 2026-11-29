---
plane: Fabric
spotultra_id: "150"
operation_id: Items_GetAppBackend
capability: apps/app-backends/get
method: GET
path: /v1/workspaces/{workspaceId}/appBackends/{appBackendId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 150 — Items_GetAppBackend

## 1. Confirming an AppBackend's current details

Before making a change, someone wants to double-check an AppBackend's current display name and description. Getting the AppBackend by its ID returns its current properties.

## 2. Verifying an AppBackend still exists

A script or process holds an AppBackend's ID from an earlier step and needs to confirm the item hasn't been deleted before continuing. Getting the AppBackend by ID either returns its properties or surfaces an item-not-found error.

## 3. Checking an AppBackend's folder placement

A workspace owner wants to know which folder a particular AppBackend currently lives in without listing the entire workspace. Getting the AppBackend by ID returns its `folderId` along with the rest of its properties.
