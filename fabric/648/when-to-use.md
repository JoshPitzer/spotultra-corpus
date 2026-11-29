---
plane: Fabric
spotultra_id: "648"
operation_id: Items_GetVariableLibrary
capability: variable-libraries/variable-library/get
method: GET
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 648 — Items_GetVariableLibrary

## Use this when

- Confirming the current display name and description of a variable library you already know the ID of.
- Checking which value set is currently active for a variable library, before deciding whether it needs to change.
- Verifying that a variable library still exists in a workspace and reading its up-to-date item details.
- Looking up a variable library's folder placement, applied tags, or sensitivity label.
- Reading a variable library's current state as a check before or after making a change to it.
- Pulling a variable library's default identity or item metadata for an audit or inventory record.
