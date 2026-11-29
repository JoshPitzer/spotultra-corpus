---
plane: Fabric
spotultra_id: "651"
operation_id: Items_UpdateVariableLibraryDefinition
capability: variable-libraries/variable-library/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 651 — Items_UpdateVariableLibraryDefinition

## Commonly confused with

### Fabric 645 — Items_ListVariableLibraries

Lists all variable libraries in a workspace rather than replacing one library's content.

Choose Fabric 645 when: you want to see which variable libraries exist in a workspace.
Choose this operation when: you already know which variable library you want and need to overwrite its content.

### Fabric 646 — Items_CreateVariableLibrary

Creates a new variable library rather than replacing an existing library's content.

Choose Fabric 646 when: you want to bring a new variable library into existence.
Choose this operation when: you want to replace the content of a variable library that already exists.

### Fabric 647 — Items_DeleteVariableLibrary

Removes the variable library rather than replacing its content or definition.

Choose Fabric 647 when: you want a variable library gone.
Choose this operation when: you want to overwrite what a variable library currently contains, not remove it.

### Fabric 648 — Items_GetVariableLibrary

Returns the library's item-level metadata properties rather than replacing its content.

Choose Fabric 648 when: you need metadata about the library itself, such as its display name, description, or workspace and folder placement.
Choose this operation when: you want to overwrite the variables, value sets, and settings that make up the library's content.

### Fabric 649 — Items_UpdateVariableLibrary

Modifies the library's item-level properties rather than replacing its content.

Choose Fabric 649 when: you want to change the library's display name, description, or other item-level metadata.
Choose this operation when: you want to overwrite the library's actual content rather than its metadata.

### Fabric 650 — Items_GetVariableLibraryDefinition

Retrieves the library's content or definition rather than replacing it.

Choose Fabric 650 when: you want to read a variable library's current variables, value sets, or settings without changing them.
Choose this operation when: you want to overwrite the library's content with a new definition.
