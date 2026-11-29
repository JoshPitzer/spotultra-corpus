---
plane: Fabric
spotultra_id: "149"
operation_id: Items_DeleteAppBackend
capability: apps/app-backends/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/appBackends/{appBackendId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 149 — Items_DeleteAppBackend

## 1. Removing an unused AppBackend

An admin reviewing a workspace finds an AppBackend that's no longer tied to any active app and wants it gone for good. Deleting the AppBackend by its ID removes it permanently.

## 2. Cleaning up after a failed setup

A team created an AppBackend with the wrong display name or in the wrong folder and wants to start over rather than fix it in place. Deleting the misconfigured AppBackend clears the way to create a correct one.

## 3. Decommissioning an app

An application is being retired, and its supporting AppBackend item in the workspace needs to be removed as part of the teardown. Deleting the AppBackend removes that piece of the app's backing infrastructure.
