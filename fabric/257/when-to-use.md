---
plane: Fabric
spotultra_id: "257"
operation_id: Staging_ExportExternalLibraries
capability: spark/staging-libraries/export-external-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/exportExternalLibraries
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 257 — Staging_ExportExternalLibraries

## Use this when

- You want to download the environment's external libraries as a single environment.yml-style file, for example to back it up or version it.
- You are moving an environment's external-library configuration to another environment and need it as a portable YML document first.
- You want to review, outside of the Fabric UI, exactly which external packages and versions an environment currently depends on.
- You are preparing to reproduce an environment's external dependencies elsewhere and need the authoritative list in file form.
