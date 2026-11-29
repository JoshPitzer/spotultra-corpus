---
plane: Fabric
spotultra_id: "647"
operation_id: Items_DeleteVariableLibrary
capability: variable-libraries/variable-library/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 647 — Items_DeleteVariableLibrary

## Commonly confused with

### Fabric 645 — Items_ListVariableLibraries

Lists all variable libraries in a workspace rather than removing one.

Choose Fabric 645 when: you want to see which variable libraries exist in a workspace.
Choose this operation when: you already know which variable library to remove.

### Fabric 646 — Items_CreateVariableLibrary

Creates a new variable library rather than removing an existing one.

Choose Fabric 646 when: you want to bring a new variable library into existence.
Choose this operation when: you want an existing variable library gone.

### Fabric 648 — Items_GetVariableLibrary

Reads the library's properties rather than removing it.

Choose Fabric 648 when: you want to check a variable library's current details without changing anything.
Choose this operation when: you want the variable library removed from the workspace.

### Fabric 649 — Items_UpdateVariableLibrary

Modifies the library's item properties rather than removing it entirely.

Choose Fabric 649 when: you want to rename or otherwise edit a variable library that should keep existing.
Choose this operation when: you want the variable library to no longer exist.

### Fabric 650 — Items_GetVariableLibraryDefinition

Returns the library's content/definition rather than removing the library.

Choose Fabric 650 when: you want to read out the variables and value sets stored in a library.
Choose this operation when: you want the library itself removed, not just inspected.

### Fabric 651 — Items_UpdateVariableLibraryDefinition

Replaces the library's content/definition rather than removing the library.

Choose Fabric 651 when: you want to overwrite a library's variables and value sets while keeping the library itself.
Choose this operation when: you want the library removed entirely, not just its contents changed.
