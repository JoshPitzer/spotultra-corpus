---
plane: Fabric
spotultra_id: "647"
operation_id: Items_DeleteVariableLibrary
capability: variable-libraries/variable-library/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 647 — Items_DeleteVariableLibrary

## Use this when

- You want to remove a variable library that's no longer needed from a workspace.
- You're cleaning up a workspace and want an unused variable library gone, but recoverable in case it's needed again.
- You want a variable library permanently and irreversibly deleted, with no chance of recovery, using a hard delete.
- A workspace is being decommissioned or restructured and its variable libraries need to be removed as part of that cleanup.
- You created a variable library by mistake or for testing and want to get rid of it now that it's served its purpose.
