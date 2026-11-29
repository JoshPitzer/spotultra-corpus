---
plane: Fabric
spotultra_id: "643"
operation_id: Items_UpdateUserDataFunctionDefinition
capability: user-data-functions/user-data-function/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/userDataFunctions/{userDataFunctionId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 643 — Items_UpdateUserDataFunctionDefinition

## Use this when

- You've changed the code of a User Data Function and need to push the new version into the workspace.
- You want to redeploy a User Data Function's functions after fixing a bug or adding a new function to the file.
- You're automating a CI/CD pipeline that publishes updated User Data Function code to Fabric after each build.
- You need to replace the entire set of definition parts (code files, configuration) for a function that already exists, rather than recreating it.
- You want the function's display metadata refreshed from its `.platform` file at the same time you push new code, using the `updateMetadata` option.
- You're syncing a locally developed and tested User Data Function's source back into its Fabric workspace item.
