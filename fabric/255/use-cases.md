---
plane: Fabric
spotultra_id: "255"
operation_id: Staging_Delete_Custom_Library_(beta)
capability: spark/staging-libraries/delete-custom-library
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 255 — Staging_Delete_Custom_Library_(beta)

## 1. Keeping a beta cleanup script running during migration

A team's existing automation calls the beta delete contract, passing the library's file name in the `libraryToDelete` query parameter, to remove staged files it no longer needs. It keeps working this way while the team plans a migration to the stable delete operation.

## 2. Removing a mistakenly staged file via the beta contract

A developer working against the beta staging endpoints uploads the wrong file and needs to remove it, using the same beta family of calls (`libraryToDelete=samplefile.jar`) already wired into their tooling.

## 3. Evaluating the beta delete contract

Someone testing Fabric's environment staging APIs in a development workspace wants to try the beta query-parameter-based delete behavior before deciding whether to build against it or wait for the stable release.
