---
plane: Fabric
spotultra_id: "259"
operation_id: Staging_RemoveExternalLibrary
capability: spark/staging-libraries/remove-external-library
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/removeExternalLibrary
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 259 — Staging_RemoveExternalLibrary

## 1. Dropping a conflicting package version

Two external libraries in an environment conflict with each other. Removing the offending one by its exact name and version resolves the conflict without touching any other staged library.

## 2. Pruning an unused dependency

An external package is no longer referenced by any notebook in the environment. Removing it by name and version keeps the environment's dependency set minimal.

## 3. Rolling back a single external library

A newly added external library caused a Spark job to fail. Removing that one library by its name and version reverts the environment to its previous working state without re-uploading the whole external-library set.
