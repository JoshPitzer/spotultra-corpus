---
plane: Fabric
spotultra_id: "646"
operation_id: Items_CreateVariableLibrary
capability: variable-libraries/variable-library/create
method: POST
path: /v1/workspaces/{workspaceId}/variableLibraries
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 646 — Items_CreateVariableLibrary

## Commonly confused with

### Fabric 645 — Items_ListVariableLibraries

Lists the existing variable libraries in a workspace rather than creating a new one.

Choose Fabric 645 when: you want to see which variable libraries already exist in a workspace.
Choose this operation when: you want to add a brand-new variable library to a workspace.

### Fabric 647 — Items_DeleteVariableLibrary

Removes an existing variable library rather than creating a new one.

Choose Fabric 647 when: you want a specific variable library gone from a workspace.
Choose this operation when: you want to bring a new variable library into existence.

### Fabric 648 — Items_GetVariableLibrary

Retrieves an existing variable library's properties rather than creating a new one.

Choose Fabric 648 when: you already have a variable library and want to check its current details.
Choose this operation when: the variable library doesn't exist yet and needs to be created.

### Fabric 649 — Items_UpdateVariableLibrary

Modifies an existing variable library's item properties rather than creating a new one.

Choose Fabric 649 when: you want to rename or otherwise edit a variable library that already exists.
Choose this operation when: no such variable library exists yet in the workspace.

### Fabric 650 — Items_GetVariableLibraryDefinition

Returns an existing library's content/definition rather than creating a new library.

Choose Fabric 650 when: you want to read out the variables and value sets already stored in a library.
Choose this operation when: you need the library itself to exist first, optionally seeded with an initial definition.

### Fabric 651 — Items_UpdateVariableLibraryDefinition

Replaces an existing library's content/definition rather than creating a new library.

Choose Fabric 651 when: you want to overwrite the variables and value sets of a library that already exists.
Choose this operation when: the library doesn't exist yet and you're setting its initial definition as part of creating it.
