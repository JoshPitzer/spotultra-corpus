---
plane: Fabric
spotultra_id: "639"
operation_id: Items_DeleteUserDataFunction
capability: user-data-functions/user-data-function/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 639 — Items_DeleteUserDataFunction

## Commonly confused with

### Fabric 637 — Items_ListUserDataFunctions

Lists all the User Data Functions in a workspace rather than removing one.

Choose Fabric 637 when: the need is to see which User Data Functions exist, for example to find the ID of the one to delete.
Choose this operation when: the need is to remove one already-identified User Data Function.

### Fabric 638 — Items_CreateUserDataFunction

Creates a new User Data Function in a workspace rather than removing an existing one.

Choose Fabric 638 when: the need is to add a brand-new User Data Function to a workspace.
Choose this operation when: the need is to remove an existing User Data Function from a workspace.

### Fabric 640 — Items_GetUserDataFunction

Reads the item properties of a User Data Function rather than removing it.

Choose Fabric 640 when: the need is to see the properties of a known User Data Function without changing it.
Choose this operation when: the need is to remove the item entirely.

### Fabric 641 — Items_UpdateUserDataFunction

Modifies a User Data Function's item properties rather than removing it entirely.

Choose Fabric 641 when: the need is to change a known User Data Function's display name, description, or other item properties while keeping the item.
Choose this operation when: the need is to remove the item, not modify it.

### Fabric 642 — Items_GetUserDataFunctionDefinition

Returns a User Data Function's code/definition rather than removing the function.

Choose Fabric 642 when: the need is to read the code/definition stored in a known User Data Function.
Choose this operation when: the need is to remove the User Data Function item itself.

### Fabric 643 — Items_UpdateUserDataFunctionDefinition

Replaces a User Data Function's code/definition rather than removing the function.

Choose Fabric 643 when: the need is to publish new code/definition content into a User Data Function that continues to exist.
Choose this operation when: the need is to remove the User Data Function entirely, not to change its code.
