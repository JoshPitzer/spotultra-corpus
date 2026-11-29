---
plane: Fabric
spotultra_id: "637"
operation_id: Items_ListUserDataFunctions
capability: user-data-functions/user-data-function/list
method: GET
path: /v1/workspaces/{workspaceId}/userDataFunctions
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 637 — Items_ListUserDataFunctions

## Commonly confused with

### Fabric 638 — Items_CreateUserDataFunction

Creates a new User Data Function item in a workspace rather than listing the ones that already exist.

Choose Fabric 638 when: the need is to add a brand-new User Data Function to a workspace, optionally with a public code definition.
Choose this operation when: the need is to see the User Data Functions that already exist in a workspace.

### Fabric 639 — Items_DeleteUserDataFunction

Removes one specific, already-identified User Data Function from a workspace rather than enumerating all of them.

Choose Fabric 639 when: the need is to permanently or soft-delete one known User Data Function by its ID.
Choose this operation when: the need is to see which User Data Functions exist, for example to find the ID of the one to act on next.

### Fabric 640 — Items_GetUserDataFunction

Retrieves the item properties of one specific, already-identified User Data Function rather than listing all of them in the workspace.

Choose Fabric 640 when: the need is details about a single, known User Data Function.
Choose this operation when: the need is the set of User Data Functions in a workspace, not the details of one already-known item.

### Fabric 641 — Items_UpdateUserDataFunction

Modifies the item properties (such as display name or description) of one existing, already-identified User Data Function rather than listing the functions in the workspace.

Choose Fabric 641 when: the need is to change a known User Data Function's display name, description, or other item properties.
Choose this operation when: the need is to see which User Data Functions exist, not to change one.

### Fabric 642 — Items_GetUserDataFunctionDefinition

Returns the code/definition content of one specific, already-identified User Data Function rather than the list of functions in the workspace.

Choose Fabric 642 when: the need is the actual function code/definition of a known User Data Function.
Choose this operation when: the need is which User Data Functions exist in the workspace, not the code inside any one of them.

### Fabric 643 — Items_UpdateUserDataFunctionDefinition

Replaces the code/definition content of one existing, already-identified User Data Function rather than listing the functions in the workspace.

Choose Fabric 643 when: the need is to publish new code/definition content into a known User Data Function.
Choose this operation when: the need is to see which User Data Functions exist, not to change the code inside one.
