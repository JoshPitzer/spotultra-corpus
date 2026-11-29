---
plane: Fabric
spotultra_id: "651"
operation_id: Items_UpdateVariableLibraryDefinition
capability: variable-libraries/variable-library/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/variableLibraries/{variableLibraryId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 651 — Items_UpdateVariableLibraryDefinition

## Use this when

- You want to replace the variables and value sets inside an existing variable library with new content.
- You're pushing a variable library definition from source control into a workspace as part of a deployment pipeline.
- You need to overwrite a variable library's settings after editing them outside of the workspace.
- You want to promote a reviewed set of value sets into a variable library so a deployment stage picks up the new values.
- You're syncing a variable library's content so it matches a definition maintained elsewhere, such as a Git repository.
- You want the library's item-level metadata refreshed from its `.platform` file at the same time its content is replaced.
