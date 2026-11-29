---
plane: Fabric
spotultra_id: "650"
operation_id: Items_GetVariableLibraryDefinition
capability: variable-libraries/variable-library/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 650 — Items_GetVariableLibraryDefinition

## Use this when

- You want to see the actual variables and their values defined inside a variable library.
- You need to inspect which value sets a variable library currently contains before making a change.
- You're exporting a variable library's content so it can be reviewed, backed up, or moved into source control.
- You want to compare the current content of a variable library against what you expect it to contain.
- You need the variable library's settings and variable definitions to feed into a downstream deployment or CI/CD pipeline.
- You're troubleshooting a parameterized deployment and need to confirm exactly what values a variable library is currently supplying.
