---
plane: Fabric
spotultra_id: "645"
operation_id: Items_ListVariableLibraries
capability: variable-libraries/variable-library/list
method: GET
path: /v1/workspaces/{workspaceId}/variableLibraries
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 645 — Items_ListVariableLibraries

## Commonly confused with

### Fabric 646 — Items_CreateVariableLibrary

Creates a new variable library rather than listing existing ones.

Choose Fabric 646 when: you need to add a brand-new variable library to a workspace.
Choose this operation when: you just want to see the variable libraries that already exist in a workspace.

### Fabric 647 — Items_DeleteVariableLibrary

Removes an existing variable library rather than listing them.

Choose Fabric 647 when: you want a specific variable library gone from the workspace.
Choose this operation when: you want to see which variable libraries are present, not remove any.

### Fabric 648 — Items_GetVariableLibrary

Retrieves one specific variable library's item properties rather than listing all of them.

Choose Fabric 648 when: you already know the variable library's ID and want its details alone.
Choose this operation when: you don't know which libraries exist yet, or want the whole set in the workspace.

### Fabric 649 — Items_UpdateVariableLibrary

Modifies an existing variable library's item properties rather than listing them.

Choose Fabric 649 when: you need to change a variable library's display name or description.
Choose this operation when: you're only reading the set of variable libraries in a workspace, not changing any.

### Fabric 650 — Items_GetVariableLibraryDefinition

Returns the variable library's content/definition (its variables and value sets) rather than listing the libraries in the workspace.

Choose Fabric 650 when: you need the actual variables and value sets inside one specific library.
Choose this operation when: you only need the list of libraries and their item-level properties, not their variable content.

### Fabric 651 — Items_UpdateVariableLibraryDefinition

Replaces the variable library's content/definition rather than listing the libraries in the workspace.

Choose Fabric 651 when: you need to overwrite a variable library's variables and value sets.
Choose this operation when: you're only enumerating which variable libraries exist, not changing any of their content.
