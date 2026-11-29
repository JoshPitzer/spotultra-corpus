---
plane: Fabric
spotultra_id: "643"
operation_id: Items_UpdateUserDataFunctionDefinition
capability: user-data-functions/user-data-function/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 643 — Items_UpdateUserDataFunctionDefinition

## Commonly confused with

### Fabric 637 — Items_ListUserDataFunctions

Lists all user data functions in a workspace rather than replacing one function's code.

Choose Fabric 637 when: you want an inventory of the User Data Functions that exist in a workspace.
Choose this operation when: you already know which function you want and need to push new code into it.

### Fabric 638 — Items_CreateUserDataFunction

Creates a new user data function rather than replacing an existing function's code.

Choose Fabric 638 when: the User Data Function doesn't exist yet and you need to create it for the first time.
Choose this operation when: the function already exists and you need to overwrite its code with a new definition.

### Fabric 639 — Items_DeleteUserDataFunction

Removes the function rather than replacing its code/definition.

Choose Fabric 639 when: you want the User Data Function gone entirely, not updated.
Choose this operation when: you want the function to keep existing but with new code.

### Fabric 640 — Items_GetUserDataFunction

Returns the function's item-level metadata properties rather than replacing its code.

Choose Fabric 640 when: you just need to read the function's display name, description, or other item properties.
Choose this operation when: you need to change what the function's code actually does.

### Fabric 641 — Items_UpdateUserDataFunction

Modifies the function's item-level properties (display name, description) rather than replacing its code.

Choose Fabric 641 when: you only need to rename the function or update its description, leaving its code untouched.
Choose this operation when: you need to replace the function's code/definition, not just its display properties.

### Fabric 642 — Items_GetUserDataFunctionDefinition

Retrieves the function's code/definition rather than replacing it.

Choose Fabric 642 when: you want to read or export the function's current code and definition parts.
Choose this operation when: you want to write new code and definition parts into the function.
