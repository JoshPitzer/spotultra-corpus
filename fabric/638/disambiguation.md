---
plane: Fabric
spotultra_id: "638"
operation_id: Items_CreateUserDataFunction
capability: user-data-functions/user-data-function/create
method: POST
path: /v1/workspaces/{workspaceId}/userDataFunctions
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 638 — Items_CreateUserDataFunction

## Commonly confused with

### Fabric 637 — Items_ListUserDataFunctions

Lists the User Data Functions that already exist in a workspace rather than creating a new one.

Choose Fabric 637 when: the need is to see the User Data Functions that already exist in a workspace.
Choose this operation when: the need is to add a brand-new User Data Function to a workspace.

### Fabric 639 — Items_DeleteUserDataFunction

Removes an existing, already-identified User Data Function from a workspace rather than creating a new one.

Choose Fabric 639 when: the need is to permanently or soft-delete a known User Data Function.
Choose this operation when: the need is to add a new User Data Function to a workspace.

### Fabric 640 — Items_GetUserDataFunction

Retrieves the item properties of an existing, already-identified User Data Function rather than creating a new one.

Choose Fabric 640 when: the need is details about a single, already-existing User Data Function.
Choose this operation when: the need is to bring a new User Data Function into existence.

### Fabric 641 — Items_UpdateUserDataFunction

Modifies the item properties of an existing, already-identified User Data Function rather than creating a new one.

Choose Fabric 641 when: the need is to change a known User Data Function's display name, description, or other item properties.
Choose this operation when: the need is to create a User Data Function that does not yet exist.

### Fabric 642 — Items_GetUserDataFunctionDefinition

Returns the code/definition content of an existing, already-identified function rather than creating a new function.

Choose Fabric 642 when: the need is to read the code/definition already stored in a known User Data Function.
Choose this operation when: the need is to create a new User Data Function, optionally supplying its initial code/definition at creation time.

### Fabric 643 — Items_UpdateUserDataFunctionDefinition

Replaces the code/definition content of an existing, already-identified function rather than creating a new function.

Choose Fabric 643 when: the need is to publish new code/definition content into a User Data Function that already exists.
Choose this operation when: the need is to create the User Data Function itself, which does not yet exist.
