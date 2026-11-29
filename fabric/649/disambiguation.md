---
plane: Fabric
spotultra_id: "649"
operation_id: Items_UpdateVariableLibrary
capability: variable-libraries/variable-library/update
method: PATCH
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 649 — Items_UpdateVariableLibrary

## Commonly confused with

### Fabric 645 — Items_ListVariableLibraries

Lists all variable libraries in a workspace rather than modifying one.

Choose Fabric 645 when: the need is to see which variable libraries exist in a workspace.
Choose this operation when: the need is to change a known variable library's display name, description, or active value set.

### Fabric 646 — Items_CreateVariableLibrary

Creates a new variable library rather than modifying an existing one.

Choose Fabric 646 when: the need is to add a brand-new variable library to a workspace.
Choose this operation when: the need is to change the properties of a variable library that already exists.

### Fabric 647 — Items_DeleteVariableLibrary

Removes the variable library entirely rather than modifying its properties.

Choose Fabric 647 when: the need is to permanently remove a known variable library from a workspace.
Choose this operation when: the need is to change a variable library's properties, not remove the item.

### Fabric 648 — Items_GetVariableLibrary

Reads the library's current item-level properties rather than changing them.

Choose Fabric 648 when: the need is to see a variable library's current display name, description, or active value set, without changing anything.
Choose this operation when: the need is to change one or more of those properties.

### Fabric 650 — Items_GetVariableLibraryDefinition

Returns the library's content/definition rather than changing its item-level properties (such as display name or description).

Choose Fabric 650 when: the need is to read the variables and value-set contents defined inside a variable library.
Choose this operation when: the need is to change the library's item-level properties, such as display name, description, or which value set is active.

### Fabric 651 — Items_UpdateVariableLibraryDefinition

Replaces the library's content/definition, not its item-level properties.

Choose Fabric 651 when: the need is to publish new variables or value-set content into a known variable library.
Choose this operation when: the need is to change the library's own display name, description, or active value set — not the variables or value sets it contains.
