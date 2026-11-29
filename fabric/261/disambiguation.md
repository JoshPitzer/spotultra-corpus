---
plane: Fabric
spotultra_id: "261"
operation_id: Staging_UploadCustomLibrary
capability: spark/staging-libraries/upload-custom-library
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/{libraryName}
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 261 — Staging_UploadCustomLibrary

## Commonly confused with

### Fabric 256 — Staging_Upload_Custom_Library_(beta)

This sibling is the beta variant of this same upload operation, at a path with no `{libraryName}` path segment: it takes the file as `multipart/form-data` rather than a raw `application/octet-stream` body, additionally accepts an `environment.yml` file as one of its supported upload formats (alongside .jar, .py, .whl, .tar.gz), and requires only the `Environment.ReadWrite.All` delegated scope rather than the release version's `Item.ReadWrite.All or Environment.ReadWrite.All`. It is a Beta release scheduled for deprecation on March 31, 2027, after which the request URL structure changes to put the library name in the path (as this operation already does) and the content type changes to `application/octet-stream`.

Choose Fabric 256 when: the caller is still on the beta multipart contract, or specifically needs to upload an `environment.yml` file through the same call used for custom libraries.
Choose this operation when: a stable, non-deprecating contract is wanted, with the library name and extension given in the URL path and the file sent as raw `application/octet-stream`.

### Fabric 262 — Staging_ListLibraries

This sibling lists staged libraries rather than uploading a new one.

Choose Fabric 262 when: the goal is to see what's already staged.
Choose this operation when: the goal is to add a new custom library file.

### Fabric 263 — Staging_List_Libraries_(beta)

This sibling is the beta variant of listing staged libraries rather than uploading one.

Choose Fabric 263 when: the goal is to read the beta-shaped staged-library listing.
Choose this operation when: the goal is to add a new custom library file.

### Fabric 260 — Staging_DeleteCustomLibrary

This sibling removes a staged custom library by name rather than uploading one.

Choose Fabric 260 when: the goal is to remove an existing staged custom library.
Choose this operation when: the goal is to add a new one.

### Fabric 255 — Staging_Delete_Custom_Library_(beta)

This sibling is the beta variant of deleting a staged library, identified via a query parameter, rather than uploading one.

Choose Fabric 255 when: the goal is to remove a staged library using the beta delete contract.
Choose this operation when: the goal is to add a new custom library file.

### Fabric 257 — Staging_ExportExternalLibraries

This sibling exports the environment's external libraries as a YML file rather than uploading a custom library.

Choose Fabric 257 when: the goal is to retrieve the current external-library set as a file.
Choose this operation when: the goal is to add a single custom library file to staging.

### Fabric 258 — Staging_ImportExternalLibraries

This sibling imports an entire environment.yml of external libraries, overriding the existing external-library set, rather than uploading one custom library file.

Choose Fabric 258 when: the goal is to replace the whole external-library set from a file.
Choose this operation when: the goal is to add a single custom library file (.jar, .py, .whl, .tar.gz), not replace external libraries.

### Fabric 259 — Staging_RemoveExternalLibrary

This sibling removes an external library rather than uploading a custom one.

Choose Fabric 259 when: the goal is to remove one external library entry.
Choose this operation when: the goal is to add a custom library file.
