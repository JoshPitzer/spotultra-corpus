---
plane: Fabric
spotultra_id: "255"
operation_id: Staging_Delete_Custom_Library_(beta)
capability: spark/staging-libraries/delete-custom-library
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 255 — Staging_Delete_Custom_Library_(beta)

## Use this when

- An existing integration already built against the beta delete contract (identifying the library through a `libraryToDelete` query parameter) needs to keep working until it is migrated.
- You are evaluating the beta delete contract itself, in a development or test setting, before adopting the stable version.
- You want to remove a staged library by naming it in a query parameter rather than in the request path.
- You need to delete one specific staged library file (its name given with extension, for example `samplefile.jar`) from an environment's staging area using this beta call.
- You are keeping a script consistent with other beta-era staging calls it already uses, until a coordinated migration to the stable staging endpoints happens.
