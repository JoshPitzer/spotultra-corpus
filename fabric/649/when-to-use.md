---
plane: Fabric
spotultra_id: "649"
operation_id: Items_UpdateVariableLibrary
capability: variable-libraries/variable-library/update
method: PATCH
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 649 — Items_UpdateVariableLibrary

## Use this when

- Switching a variable library's active value set, for example to move a deployment stage to a different set of variable values.
- Renaming a variable library's display name to something clearer or more consistent.
- Updating a variable library's description to reflect a change in its purpose.
- Changing several of a known variable library's properties (display name, description, active value set) in one call.
- Rolling a variable library's active value set back to a previous one after a deployment issue.
