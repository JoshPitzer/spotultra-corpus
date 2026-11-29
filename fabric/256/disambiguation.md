---
plane: Fabric
spotultra_id: "256"
operation_id: Staging_Upload_Custom_Library_(beta)
capability: spark/staging-libraries/upload-custom-library
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 256 — Staging_Upload_Custom_Library_(beta)

## Commonly confused with

### Fabric 261 — Staging_UploadCustomLibrary

This sibling is the non-beta variant of this same upload operation, with the library name given as a `{libraryName}` path parameter and the file sent as a raw `application/octet-stream` body, and it requires `Item.ReadWrite.All or Environment.ReadWrite.All` rather than this operation's `Environment.ReadWrite.All`-only scope; it does not list `environment.yml` among its supported formats. It is the stable release version, not scheduled for deprecation.

Choose Fabric 261 when: a stable, non-deprecating contract is wanted, with the library name and extension given in the URL path and the file sent as raw `application/octet-stream`.
Choose this operation when: the caller is still on the beta multipart contract, or specifically needs to upload an `environment.yml` file through the same call used for custom libraries.

### Fabric 262 — Staging_ListLibraries

This sibling lists staged libraries rather than uploading one.

Choose Fabric 262 when: the goal is to see what's already staged.
Choose this operation when: the goal is to add a library or environment.yml using the beta upload contract.

### Fabric 263 — Staging_List_Libraries_(beta)

This sibling is the beta variant of listing staged libraries rather than uploading one.

Choose Fabric 263 when: the goal is to read the beta-shaped staged-library listing.
Choose this operation when: the goal is to upload a new library or environment.yml.

### Fabric 260 — Staging_DeleteCustomLibrary

This sibling removes a staged custom library rather than uploading one.

Choose Fabric 260 when: the goal is to remove an existing staged custom library.
Choose this operation when: the goal is to add a new one.

### Fabric 255 — Staging_Delete_Custom_Library_(beta)

This sibling is the beta variant of deleting a staged library rather than uploading one.

Choose Fabric 255 when: the goal is to remove a staged library using the beta delete contract.
Choose this operation when: the goal is to add a new library or environment.yml.

### Fabric 257 — Staging_ExportExternalLibraries

This sibling exports the environment's external libraries as a YML file rather than uploading a custom one.

Choose Fabric 257 when: the goal is to retrieve the current external-library set as a file.
Choose this operation when: the goal is to add a library file via the beta upload contract.

### Fabric 258 — Staging_ImportExternalLibraries

This sibling imports an entire environment.yml of external libraries, overriding the existing set, through a dedicated import endpoint, rather than uploading one library file through this general beta upload call.

Choose Fabric 258 when: the intent is specifically to replace the whole external-library set via the dedicated import operation.
Choose this operation when: the intent is to upload a single file (including, per this operation's own supported formats, an environment.yml) through the general beta upload call.

### Fabric 259 — Staging_RemoveExternalLibrary

This sibling removes an external library rather than uploading a custom one.

Choose Fabric 259 when: the goal is to remove one external library entry.
Choose this operation when: the goal is to add a custom library file or environment.yml.
