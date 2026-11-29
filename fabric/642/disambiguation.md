---
plane: Fabric
spotultra_id: "642"
operation_id: Items_GetUserDataFunctionDefinition
capability: user-data-functions/user-data-function/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 642 — Items_GetUserDataFunctionDefinition

## Commonly confused with

### Fabric 637 — Items_ListUserDataFunctions

Lists all User Data Functions in a workspace rather than returning one function's code/definition.

Choose Fabric 637 when: the need is to see every User Data Function in a workspace, for example to find the ID of the one whose code is needed.
Choose this operation when: the ID of one specific User Data Function is already known and its actual code/definition content is needed.

### Fabric 638 — Items_CreateUserDataFunction

Creates a new User Data Function rather than returning an existing function's code.

Choose Fabric 638 when: the need is to add a brand-new User Data Function to a workspace.
Choose this operation when: the User Data Function already exists and its current code/definition needs to be read.

### Fabric 639 — Items_DeleteUserDataFunction

Removes the function rather than returning its code/definition.

Choose Fabric 639 when: the need is to permanently remove a known User Data Function.
Choose this operation when: the need is to read the function's code, not to remove it.

### Fabric 640 — Items_GetUserDataFunction

Returns the function's item-level metadata properties, not its actual code/definition content.

Choose Fabric 640 when: the need is only the display name, description, folder, tags, or sensitivity label of the item.
Choose this operation when: the need is the actual code and supporting files inside the function.

### Fabric 641 — Items_UpdateUserDataFunction

Modifies the function's item-level properties (display name, description) rather than returning its code.

Choose Fabric 641 when: the need is to change the item's display name or description.
Choose this operation when: the need is to read the function's existing code/definition, not to change item-level properties.

### Fabric 643 — Items_UpdateUserDataFunctionDefinition

Replaces the function's code/definition rather than retrieving it.

Choose Fabric 643 when: the need is to publish new code/definition content into a known User Data Function.
Choose this operation when: the need is to retrieve the function's current code/definition content, not to change it.
