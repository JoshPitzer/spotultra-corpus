---
plane: Fabric
spotultra_id: "260"
operation_id: Staging_DeleteCustomLibrary
capability: spark/staging-libraries/delete-custom-library
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 260 — Staging_DeleteCustomLibrary

## Use this when

- A staged .jar, .py, .whl, or .tar.gz file is no longer needed and you want it removed from the environment before publishing.
- You uploaded a custom library by mistake and need to remove it from staging.
- You are cleaning up an environment's staged libraries as part of routine maintenance.
- You are replacing a custom library and want to remove the old file by name using the stable, non-deprecating delete contract, where the library name is given directly in the URL path.
- You need to script the removal of a specific custom library file identified by its exact name and extension.
