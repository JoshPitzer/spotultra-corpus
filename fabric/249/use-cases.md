---
plane: Fabric
spotultra_id: "249"
operation_id: Published_ExportExternalLibraries
capability: spark/published/export-external-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/libraries/exportExternalLibraries
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 249 — Published_ExportExternalLibraries

## 1. Archiving an environment's external library configuration

Before making changes to a Spark environment, an engineer wants a snapshot of its current external library definitions in case the changes need to be rolled back. Exporting the external libraries produces a `YML` file capturing exactly what's published today.

## 2. Recreating the same external libraries in another environment

A team wants a new environment to have the same external (feed-based) libraries as an existing one. Exporting the external libraries from the source environment gives them the `YML` definition they can use as the basis for configuring the new environment.

## 3. Documenting external dependencies for a change review

A workspace owner needs to attach a record of an environment's external library configuration to a change-approval ticket. Exporting the external libraries produces the `YML` file to include as documentation.
