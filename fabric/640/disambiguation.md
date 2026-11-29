---
plane: Fabric
spotultra_id: "640"
operation_id: Items_GetUserDataFunction
capability: user-data-functions/user-data-function/get
method: GET
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 640 — Items_GetUserDataFunction

## Commonly confused with

### Fabric 637 — Items_ListUserDataFunctions

Lists all User Data Function items in a workspace rather than retrieving one by ID.

Choose Fabric 637 when: the need is to see every User Data Function in a workspace, or to find the ID of one whose name is known.
Choose this operation when: the ID of one specific User Data Function is already known and only its properties are needed.

### Fabric 638 — Items_CreateUserDataFunction

Creates a new User Data Function item in a workspace rather than retrieving the properties of an existing one.

Choose Fabric 638 when: the need is to add a brand-new User Data Function to a workspace.
Choose this operation when: the User Data Function already exists and its current properties need to be read.

### Fabric 639 — Items_DeleteUserDataFunction

Removes the specified User Data Function rather than reading its properties.

Choose Fabric 639 when: the need is to permanently remove a known User Data Function.
Choose this operation when: the need is to read a known User Data Function's properties, not to remove it.

### Fabric 641 — Items_UpdateUserDataFunction

Modifies the item properties (such as display name or description) of the specified User Data Function rather than just reading them.

Choose Fabric 641 when: the need is to change a known User Data Function's display name, description, or other item properties.
Choose this operation when: the need is only to read the current properties, without changing anything.

### Fabric 642 — Items_GetUserDataFunctionDefinition

Returns the function's actual code/definition content, not its item-level metadata properties.

Choose Fabric 642 when: the need is the function's code or definition content.
Choose this operation when: the need is item-level metadata — display name, description, folder, tags, sensitivity label — not the code inside the function.

### Fabric 643 — Items_UpdateUserDataFunctionDefinition

Replaces the function's code/definition rather than reading its item-level properties.

Choose Fabric 643 when: the need is to publish new code/definition content into a known User Data Function.
Choose this operation when: the need is to read the current item-level properties, not to change the code.
