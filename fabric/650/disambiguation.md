---
plane: Fabric
spotultra_id: "650"
operation_id: Items_GetVariableLibraryDefinition
capability: variable-libraries/variable-library/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 650 — Items_GetVariableLibraryDefinition

## Commonly confused with

### Fabric 645 — Items_ListVariableLibraries

Lists all variable libraries in a workspace rather than returning one library's content.

Choose Fabric 645 when: you want to see which variable libraries exist in a workspace.
Choose this operation when: you already know which variable library you want and need to see its content.

### Fabric 646 — Items_CreateVariableLibrary

Creates a new variable library rather than returning an existing library's content.

Choose Fabric 646 when: you want to bring a new variable library into existence.
Choose this operation when: you want the content of a variable library that already exists.

### Fabric 647 — Items_DeleteVariableLibrary

Removes the variable library rather than returning its content or definition.

Choose Fabric 647 when: you want a variable library gone.
Choose this operation when: you want to read what a variable library currently contains.

### Fabric 648 — Items_GetVariableLibrary

Returns the library's item-level metadata properties, not its actual content or definition.

Choose Fabric 648 when: you need metadata about the library itself, such as its display name, description, or workspace and folder placement.
Choose this operation when: you need the variables, value sets, and settings that make up the library's content.

### Fabric 649 — Items_UpdateVariableLibrary

Modifies the library's item-level properties rather than returning its content.

Choose Fabric 649 when: you want to change the library's display name, description, or other item-level metadata.
Choose this operation when: you want to retrieve the library's content rather than change its metadata.

### Fabric 651 — Items_UpdateVariableLibraryDefinition

Replaces the library's content or definition rather than retrieving it.

Choose Fabric 651 when: you want to overwrite a variable library's variables, value sets, or settings with new content.
Choose this operation when: you want to read the library's current content without changing it.
