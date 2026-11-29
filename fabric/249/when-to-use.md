---
plane: Fabric
spotultra_id: "249"
operation_id: Published_ExportExternalLibraries
capability: spark/published/export-external-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/libraries/exportExternalLibraries
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 249 — Published_ExportExternalLibraries

## Use this when

- You want a downloadable `YML` file of an environment's published external library definitions.
- You need to back up or archive an environment's current external (feed-based) library configuration.
- You're preparing to recreate the same external library set in another environment and need the definition file to reuse.
- You want to hand a teammate or a change-review process the exact `YML` content describing what's published, rather than a JSON listing.
- You're documenting an environment's external dependencies as part of a release or compliance record.
