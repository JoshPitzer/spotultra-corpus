---
plane: Fabric
spotultra_id: "258"
operation_id: Staging_ImportExternalLibraries
capability: spark/staging-libraries/import-external-libraries
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/importExternalLibraries
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 258 — Staging_ImportExternalLibraries

## 1. Restoring external libraries from a backup file

An environment's external libraries were accidentally cleared. Uploading a previously exported environment.yml file restores the environment to its intended external-dependency state in one call.

## 2. Standardizing dependencies across environments

A team maintains one environment.yml file as the source of truth for external packages and imports it into every environment that should share the same dependency set, replacing whatever each environment had before.

## 3. Applying a dependency update in one step

A data science team updates version pins for several external packages in their environment.yml file and imports it, replacing the environment's entire external-library set with the new versions at once.
