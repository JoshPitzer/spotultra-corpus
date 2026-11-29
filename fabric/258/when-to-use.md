---
plane: Fabric
spotultra_id: "258"
operation_id: Staging_ImportExternalLibraries
capability: spark/staging-libraries/import-external-libraries
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/importExternalLibraries
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 258 — Staging_ImportExternalLibraries

## Use this when

- You have a complete environment.yml file and want an environment's external libraries to match it exactly, replacing whatever external libraries it currently has staged.
- You are restoring a previously exported set of external libraries into an environment from a saved YML file.
- You are copying the external-library configuration from one environment to another using a shared environment.yml.
- You want to reset an environment's external-library set to a known, fully-specified state in one call.
- You maintain external dependencies as a versioned environment.yml file and want to push the whole file's contents into staging in one step.
