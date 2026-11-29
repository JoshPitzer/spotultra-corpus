---
plane: Fabric
spotultra_id: "261"
operation_id: Staging_UploadCustomLibrary
capability: spark/staging-libraries/upload-custom-library
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 261 — Staging_UploadCustomLibrary

## Use this when

- You have a compiled .jar, .py script, .whl wheel, or .tar.gz package that a Spark workload in an environment needs, and you want to add it to staging before publishing.
- You are updating an environment's custom library set with a new version of a file, naming it by the same or a new filename with extension.
- You are scripting environment setup and need to push custom library files one at a time into a Fabric environment's staging area.
- You want to add a custom library using the stable, non-deprecating upload contract, where the library's name and extension are given directly in the request path.
- You are replacing a previously staged custom library file with an updated build under the same name.
