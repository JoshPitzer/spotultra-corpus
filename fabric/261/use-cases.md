---
plane: Fabric
spotultra_id: "261"
operation_id: Staging_UploadCustomLibrary
capability: spark/staging-libraries/upload-custom-library
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 261 — Staging_UploadCustomLibrary

## 1. Adding a compiled JAR to an environment

A data engineer has built a custom Scala library packaged as a .jar file and needs Spark jobs in a Fabric environment to use it. Uploading it into staging with its filename and extension makes it available for the environment once published.

## 2. Distributing a shared Python helper module

A team maintains a shared .py utility module used across notebooks. Uploading the file into the environment's staging area lets everyone in the workspace pull in the same helper code without each notebook installing it separately.

## 3. Replacing an outdated wheel package

A previously staged .whl package is out of date. Uploading a new .whl file under the same library name replaces the staged version so the next publish picks up the updated build.
