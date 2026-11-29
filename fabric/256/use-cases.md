---
plane: Fabric
spotultra_id: "256"
operation_id: Staging_Upload_Custom_Library_(beta)
capability: spark/staging-libraries/upload-custom-library
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 256 — Staging_Upload_Custom_Library_(beta)

## 1. Keeping a beta integration running during migration

A team's existing automation was written against the beta multipart upload contract before the stable version existed. It continues to call this endpoint to add custom library files while the team plans its move to the stable upload operation.

## 2. Uploading an environment.yml through the library upload call

A developer wants to add an environment.yml describing external dependencies using the same upload call used for custom library files, a format this beta operation's own record lists as supported.

## 3. Evaluating the beta upload contract

Someone testing Fabric's environment APIs in a development workspace wants to try the beta multipart/form-data upload behavior before deciding whether to build against it or wait for the stable release.
