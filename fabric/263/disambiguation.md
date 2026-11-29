---
plane: Fabric
spotultra_id: "263"
operation_id: Staging_List_Libraries_(beta)
capability: spark/staging-libraries/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 263 — Staging_List_Libraries_(beta)

## Commonly confused with

### Fabric 262 — Staging_ListLibraries

This sibling is the same listing endpoint invoked with `beta=false` instead of `beta=true`; it is the stable release version, returning a flat `libraries` array of typed `CustomLibrary`/`ExternalLibrary` items (each with a `name`, and `version` for external libraries) and documenting a `continuationToken` query parameter for pagination, rather than the beta's file-type-grouped `customLibraries` object plus a raw `environmentYml` string. It is not scheduled for deprecation.

Choose Fabric 262 when: a stable, non-deprecating contract is wanted, or the caller wants a single flat list of custom and external libraries rather than libraries grouped by file extension.
Choose this operation when: the caller is still on the beta contract (file-type-grouped custom libraries plus a raw environment.yml string) and has not yet migrated.

### Fabric 261 — Staging_UploadCustomLibrary

This sibling uploads a new custom library file into staging rather than listing what is already staged.

Choose Fabric 261 when: the goal is to add a new .jar, .py, .whl, or .tar.gz file to the environment.
Choose this operation when: the goal is to view the current staged libraries in the beta shape, not add one.

### Fabric 260 — Staging_DeleteCustomLibrary

This sibling removes one staged custom library by name rather than listing all staged libraries.

Choose Fabric 260 when: the goal is to remove a specific custom library file.
Choose this operation when: the goal is to see the current staged-library set, not remove one.

### Fabric 256 — Staging_Upload_Custom_Library_(beta)

This sibling is the beta variant of uploading a custom library (and, per its own record, also accepts an environment.yml as a supported upload format) rather than listing staged libraries.

Choose Fabric 256 when: the goal is to add a library or environment.yml using the beta upload contract.
Choose this operation when: the goal is to read the current staged-library inventory in the beta shape, not add to it.

### Fabric 255 — Staging_Delete_Custom_Library_(beta)

This sibling is the beta variant of deleting a staged library, identified via a query parameter, rather than listing staged libraries.

Choose Fabric 255 when: the goal is to remove a staged library using the beta delete contract.
Choose this operation when: the goal is to view what's staged, not remove anything.

### Fabric 257 — Staging_ExportExternalLibraries

This sibling exports only the external libraries recorded in the environment as a downloadable YML file, rather than returning the full custom-plus-external inventory in a JSON response body.

Choose Fabric 257 when: the goal is a downloadable environment.yml-style file of external libraries only.
Choose this operation when: the goal is an in-response listing of staged libraries (custom and external) in the beta shape.

### Fabric 258 — Staging_ImportExternalLibraries

This sibling uploads an environment.yml file that overrides the existing external libraries, rather than listing what is currently staged.

Choose Fabric 258 when: the goal is to replace the environment's entire external-library set from a file.
Choose this operation when: the goal is to see what is currently staged, not replace it.

### Fabric 259 — Staging_RemoveExternalLibrary

This sibling removes a single named-and-versioned external library rather than listing all staged libraries.

Choose Fabric 259 when: the goal is to remove one specific external library.
Choose this operation when: the goal is to see the full staged-library inventory, not remove one entry from it.
