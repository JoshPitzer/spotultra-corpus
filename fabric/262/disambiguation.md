---
plane: Fabric
spotultra_id: "262"
operation_id: Staging_ListLibraries
capability: spark/staging-libraries/list-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries?beta=false
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 262 — Staging_ListLibraries

## Commonly confused with

### Fabric 263 — Staging_List_Libraries_(beta)

This sibling is the same listing endpoint invoked with `beta=true` instead of `beta=false`; it is a Beta release (evaluation/development only, not recommended for production) that returns a different response shape — a `LibrariesPreview` object splitting custom libraries into `customLibraries.jarFiles`/`pyFiles`/`wheelFiles`/`rTarFiles` arrays and external libraries into a raw `environmentYml` string — rather than the flat `libraries` array of typed `CustomLibrary`/`ExternalLibrary` items this release version returns. It is scheduled for deprecation on March 31, 2027, when `beta` will default to `false`.

Choose Fabric 263 when: the caller still depends on the beta response shape (separate file-type arrays plus a raw environment.yml string) or has not yet migrated off the deprecated beta contract.
Choose this operation when: a stable, non-deprecating response shape is wanted — a single `libraries` array of typed custom/external entries, each with a consistent `name` (and `version` for external libraries).

### Fabric 261 — Staging_UploadCustomLibrary

This sibling uploads a new custom library file into staging rather than listing what is already staged.

Choose Fabric 261 when: the goal is to add a new .jar, .py, .whl, or .tar.gz file to the environment's staged libraries.
Choose this operation when: the goal is to see what is already staged, not to add anything.

### Fabric 260 — Staging_DeleteCustomLibrary

This sibling removes one staged custom library by name rather than listing all staged libraries.

Choose Fabric 260 when: the goal is to remove a specific custom library file that is no longer needed.
Choose this operation when: the goal is to view the current set of staged libraries, not remove one.

### Fabric 256 — Staging_Upload_Custom_Library_(beta)

This sibling is the beta variant of uploading a custom library (and, per its own record, also accepts an environment.yml as one of its supported upload formats) rather than listing staged libraries.

Choose Fabric 256 when: the goal is to add a library or environment.yml file using the beta upload contract.
Choose this operation when: the goal is to read the current staged-library inventory, not to add to it.

### Fabric 255 — Staging_Delete_Custom_Library_(beta)

This sibling is the beta variant of deleting a staged library, identified via a query parameter rather than the stable path-parameter shape, rather than listing staged libraries.

Choose Fabric 255 when: the goal is to remove a staged library using the beta delete contract.
Choose this operation when: the goal is to view what's staged, not remove anything.

### Fabric 257 — Staging_ExportExternalLibraries

This sibling exports only the external libraries recorded in the environment as a YML file, rather than listing all staged libraries (custom and external) in structured JSON.

Choose Fabric 257 when: the goal is a downloadable environment.yml-style file of external libraries only, for example to move them to another environment.
Choose this operation when: the goal is a structured, in-response inventory of both custom and external staged libraries.

### Fabric 258 — Staging_ImportExternalLibraries

This sibling uploads an environment.yml file that overrides the existing external libraries, rather than listing what is currently staged.

Choose Fabric 258 when: the goal is to replace the environment's entire external-library set from a file.
Choose this operation when: the goal is to see what is currently staged, not to replace it.

### Fabric 259 — Staging_RemoveExternalLibrary

This sibling removes a single named-and-versioned external library rather than listing all staged libraries.

Choose Fabric 259 when: the goal is to remove one specific external library from the staged set.
Choose this operation when: the goal is to see the full staged-library inventory, not remove one entry from it.
