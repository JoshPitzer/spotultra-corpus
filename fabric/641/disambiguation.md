---
plane: Fabric
spotultra_id: "641"
operation_id: Items_UpdateUserDataFunction
capability: user-data-functions/user-data-function/update
method: PATCH
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 641 — Items_UpdateUserDataFunction

## Commonly confused with

### Fabric 637 — Items_ListUserDataFunctions

Lists all User Data Functions in a workspace rather than modifying one.

Choose Fabric 637 when: the need is to see every User Data Function in a workspace, for example to find the ID of the one to change.
Choose this operation when: the ID of one specific User Data Function is already known and its display name or description needs to change.

### Fabric 638 — Items_CreateUserDataFunction

Creates a new User Data Function rather than modifying an existing one.

Choose Fabric 638 when: the need is to add a brand-new User Data Function to a workspace.
Choose this operation when: the User Data Function already exists and only its properties need to change.

### Fabric 639 — Items_DeleteUserDataFunction

Removes the function entirely rather than modifying its properties.

Choose Fabric 639 when: the need is to permanently remove a known User Data Function.
Choose this operation when: the need is to keep the User Data Function but change its display name or description.

### Fabric 640 — Items_GetUserDataFunction

Reads the function's current item-level properties rather than changing them.

Choose Fabric 640 when: the need is only to see the current display name, description, or other item properties.
Choose this operation when: the need is to actually change the display name or description, not just read them.

### Fabric 642 — Items_GetUserDataFunctionDefinition

Returns the function's code/definition rather than changing its item-level properties (such as display name or description).

Choose Fabric 642 when: the need is to retrieve the function's actual code or definition content.
Choose this operation when: the need is to change the item's display name or description, not to read or change its code.

### Fabric 643 — Items_UpdateUserDataFunctionDefinition

Replaces the function's code/definition content, not its item-level properties (display name, description).

Choose Fabric 643 when: the need is to publish new code/definition content into a known User Data Function.
Choose this operation when: the need is to change the item's display name or description, not the code inside it.
