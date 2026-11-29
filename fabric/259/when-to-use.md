---
plane: Fabric
spotultra_id: "259"
operation_id: Staging_RemoveExternalLibrary
capability: spark/staging-libraries/remove-external-library
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/removeExternalLibrary
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 259 — Staging_RemoveExternalLibrary

## Use this when

- You want to remove one specific external package (by name and version) from an environment without touching any other staged libraries.
- A particular external dependency is causing a conflict and needs to be dropped from the environment's staged set.
- You are pruning unused external packages from an environment one at a time, rather than replacing the whole external-library set.
- You know the exact name and version of the external library to remove and want a targeted deletion rather than a full environment.yml override.
