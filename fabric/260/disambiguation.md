---
plane: Fabric
spotultra_id: "260"
operation_id: Staging_DeleteCustomLibrary
capability: spark/staging-libraries/delete-custom-library
method: DELETE
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 260 — Staging_DeleteCustomLibrary

## Commonly confused with

### Fabric 255 — Staging_Delete_Custom_Library_(beta)

This sibling is the beta variant of this same delete operation, at a path with no `{libraryName}` segment: the library to delete is identified with a required `libraryToDelete` query parameter instead of a path parameter, and it requires only the `Environment.ReadWrite.All` delegated scope rather than this operation's `Item.ReadWrite.All or Environment.ReadWrite.All`. It is a Beta release scheduled for deprecation on March 31, 2027, after which the request URL structure changes to put the library name directly in the URL path (as this operation already does).

Choose Fabric 255 when: the caller is still on the beta contract that identifies the library via the `libraryToDelete` query parameter.
Choose this operation when: a stable, non-deprecating contract is wanted, with the library name and extension given directly in the URL path.

### Fabric 262 — Staging_ListLibraries

This sibling lists staged libraries rather than removing one.

Choose Fabric 262 when: the goal is to see what's currently staged.
Choose this operation when: the goal is to remove a specific staged custom library.

### Fabric 263 — Staging_List_Libraries_(beta)

This sibling is the beta variant of listing staged libraries rather than removing one.

Choose Fabric 263 when: the goal is to read the beta-shaped staged-library listing.
Choose this operation when: the goal is to remove a specific staged custom library.

### Fabric 261 — Staging_UploadCustomLibrary

This sibling uploads a new library rather than removing one.

Choose Fabric 261 when: the goal is to add a new custom library file.
Choose this operation when: the goal is to remove an existing one.

### Fabric 256 — Staging_Upload_Custom_Library_(beta)

This sibling is the beta variant of uploading a custom library (or environment.yml) rather than removing one.

Choose Fabric 256 when: the goal is to add a new library or environment.yml using the beta upload contract.
Choose this operation when: the goal is to remove an existing staged custom library.

### Fabric 257 — Staging_ExportExternalLibraries

This sibling exports the environment's external libraries as a YML file rather than deleting a custom one.

Choose Fabric 257 when: the goal is to retrieve the current external-library set as a file.
Choose this operation when: the goal is to delete a specific staged custom library file.

### Fabric 258 — Staging_ImportExternalLibraries

This sibling imports external libraries, overriding the existing set, rather than deleting a custom one.

Choose Fabric 258 when: the goal is to replace the whole external-library set from a file.
Choose this operation when: the goal is to delete one specific custom library file.

### Fabric 259 — Staging_RemoveExternalLibrary

This sibling removes an EXTERNAL library (identified by name and version, via a dedicated endpoint) rather than a CUSTOM (uploaded) file.

Choose Fabric 259 when: the item to remove is an external (package-manager-style) library, not an uploaded custom file.
Choose this operation when: the item to remove is a custom library file such as a .jar, .py, .whl, or .tar.gz.
