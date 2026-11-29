---
plane: Fabric
spotultra_id: "259"
operation_id: Staging_RemoveExternalLibrary
capability: spark/staging-libraries/remove-external-library
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/removeExternalLibrary
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 259 — Staging_RemoveExternalLibrary

## Commonly confused with

### Fabric 262 — Staging_ListLibraries

This sibling lists staged libraries rather than removing one external library.

Choose Fabric 262 when: the goal is to see what's currently staged.
Choose this operation when: the goal is to remove one specific external library by name and version.

### Fabric 263 — Staging_List_Libraries_(beta)

This sibling is the beta variant of listing staged libraries rather than removing one external library.

Choose Fabric 263 when: the goal is to read the beta-shaped staged-library listing.
Choose this operation when: the goal is to remove one specific external library.

### Fabric 261 — Staging_UploadCustomLibrary

This sibling uploads a CUSTOM library file rather than removing an EXTERNAL one.

Choose Fabric 261 when: the item involved is an uploaded custom file such as a .jar, .py, .whl, or .tar.gz, and the action is to add it.
Choose this operation when: the item involved is an external (package-manager-style) library, and the action is to remove it.

### Fabric 256 — Staging_Upload_Custom_Library_(beta)

This sibling is the beta variant of uploading a custom library (or environment.yml) rather than removing an external one.

Choose Fabric 256 when: the goal is to add a library or environment.yml using the beta upload contract.
Choose this operation when: the goal is to remove one specific external library.

### Fabric 260 — Staging_DeleteCustomLibrary

This sibling removes a CUSTOM (uploaded) library, identified by file name in the URL path, rather than an EXTERNAL one identified by name and version in a request body.

Choose Fabric 260 when: the item to remove is an uploaded custom file such as a .jar, .py, .whl, or .tar.gz.
Choose this operation when: the item to remove is an external (package-manager-style) library.

### Fabric 255 — Staging_Delete_Custom_Library_(beta)

This sibling is the beta variant of deleting a custom library rather than removing an external one.

Choose Fabric 255 when: the item to remove is an uploaded custom file, via the beta delete contract.
Choose this operation when: the item to remove is an external library.

### Fabric 257 — Staging_ExportExternalLibraries

This sibling exports (reads) all external libraries as a YML file rather than removing one.

Choose Fabric 257 when: the goal is to retrieve the full external-library set as a file.
Choose this operation when: the goal is to remove one specific external library entry.

### Fabric 258 — Staging_ImportExternalLibraries

This sibling replaces the entire external-library set from an environment.yml file rather than removing just one library.

Choose Fabric 258 when: the goal is to replace the whole external-library set at once.
Choose this operation when: the goal is to remove a single named-and-versioned external library while leaving the rest untouched.
