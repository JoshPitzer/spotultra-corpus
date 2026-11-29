---
plane: Fabric
spotultra_id: "260"
operation_id: Staging_DeleteCustomLibrary
capability: spark/staging-libraries/delete-custom-library
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 260 — Staging_DeleteCustomLibrary

## 1. Removing a deprecated JAR file

A team retires an old Java library that Spark jobs no longer need. Deleting the .jar file by name from the environment's staging area keeps the environment lean before the next publish.

## 2. Undoing an accidental upload

Someone uploads the wrong .whl file to an environment's staging area. Deleting it by its exact filename removes the mistake before it gets published.

## 3. Cleaning up before republishing an environment

Before republishing an environment, an administrator reviews staged custom libraries and removes ones that are no longer referenced by any notebook or job, deleting each by name.
