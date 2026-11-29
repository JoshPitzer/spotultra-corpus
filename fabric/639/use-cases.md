---
plane: Fabric
spotultra_id: "639"
operation_id: Items_DeleteUserDataFunction
capability: user-data-functions/user-data-function/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 639 — Items_DeleteUserDataFunction

## 1. Removing a retired function from a workspace

A team has finished using a User Data Function and no longer needs it in the workspace. Deleting it, by default a soft delete, removes it from active use while leaving open the possibility of recovery if it turns out to still be needed.

## 2. Permanently purging a function to satisfy a compliance requirement

A workspace owner needs to make sure a specific User Data Function containing sensitive logic is completely and irrecoverably removed from the tenant, not merely hidden. Deleting it with `hardDelete` set to true permanently erases the item with no possibility of recovery.

## 3. Cleaning up after decommissioning a project

A project has ended and its workspace items, including several User Data Functions, are being cleaned up one by one. Deleting each User Data Function by its ID removes it from the workspace as part of that cleanup.
