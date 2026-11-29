---
plane: Fabric
spotultra_id: "639"
operation_id: Items_DeleteUserDataFunction
capability: user-data-functions/user-data-function/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 639 — Items_DeleteUserDataFunction

## Use this when

- Someone wants to remove a User Data Function that is no longer needed from a workspace.
- Someone wants to permanently and irrecoverably delete a User Data Function, for example to satisfy a data-retention or compliance requirement.
- Someone wants to soft-delete a User Data Function so it can potentially still be recovered afterward, rather than removing it outright.
- Someone is cleaning up a workspace's items and needs to remove one specific, already-identified User Data Function by its ID.
- Someone is decommissioning a project and needs to remove the User Data Functions that were part of it.
