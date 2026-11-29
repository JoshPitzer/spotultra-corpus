---
plane: Fabric
spotultra_id: "648"
operation_id: Items_GetVariableLibrary
capability: variable-libraries/variable-library/get
method: GET
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 648 — Items_GetVariableLibrary

## Commonly confused with

### Fabric 645 — Items_ListVariableLibraries

Lists all variable libraries in a workspace rather than retrieving one by ID.

Choose Fabric 645 when: the need is to see which variable libraries exist in a workspace, for example to find the ID of the one to look up next.
Choose this operation when: the need is the details of one already-identified variable library.

### Fabric 646 — Items_CreateVariableLibrary

Creates a new variable library in a workspace rather than retrieving an existing one.

Choose Fabric 646 when: the need is to add a brand-new variable library to a workspace.
Choose this operation when: the need is to read the current properties of a variable library that already exists.

### Fabric 647 — Items_DeleteVariableLibrary

Removes the variable library entirely rather than reading its properties.

Choose Fabric 647 when: the need is to permanently remove a known variable library from a workspace.
Choose this operation when: the need is to see a variable library's current properties, not to remove it.

### Fabric 649 — Items_UpdateVariableLibrary

Modifies the library's item properties, such as display name, description, or active value set, rather than just reading them.

Choose Fabric 649 when: the need is to change a known variable library's display name, description, or active value set.
Choose this operation when: the need is to see a variable library's current properties without changing anything.

### Fabric 650 — Items_GetVariableLibraryDefinition

Returns the library's actual content/definition — its variables and value sets — not its item-level metadata properties.

Choose Fabric 650 when: the need is the variables and value-set contents defined inside a variable library.
Choose this operation when: the need is the library's item-level properties, such as display name, description, or which value set is active — not the variables or value sets themselves.

### Fabric 651 — Items_UpdateVariableLibraryDefinition

Replaces the library's content/definition rather than reading its item-level properties.

Choose Fabric 651 when: the need is to publish new variables or value-set content into a known variable library.
Choose this operation when: the need is to read a variable library's current item-level properties, not to change its content.
