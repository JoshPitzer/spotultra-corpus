---
plane: Fabric
spotultra_id: "258"
operation_id: Staging_ImportExternalLibraries
capability: spark/staging-libraries/import-external-libraries
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/importExternalLibraries
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 258 — Staging_ImportExternalLibraries

## Commonly confused with

### Fabric 262 — Staging_ListLibraries

This sibling lists staged libraries rather than importing (replacing) the external set.

Choose Fabric 262 when: the goal is to see what's currently staged.
Choose this operation when: the goal is to replace the whole external-library set from an environment.yml file.

### Fabric 263 — Staging_List_Libraries_(beta)

This sibling is the beta variant of listing staged libraries rather than importing (replacing) the external set.

Choose Fabric 263 when: the goal is to read the beta-shaped staged-library listing.
Choose this operation when: the goal is to replace the whole external-library set from a file.

### Fabric 261 — Staging_UploadCustomLibrary

This sibling uploads one custom library file (.jar, .py, .whl, .tar.gz) rather than replacing the whole external-library set via an environment.yml.

Choose Fabric 261 when: the goal is to add a single custom library file.
Choose this operation when: the goal is to replace the environment's entire external-library set.

### Fabric 256 — Staging_Upload_Custom_Library_(beta)

This sibling is the beta variant of uploading a single custom library (which, per its own record, also accepts an environment.yml as one of its supported formats through the general upload call) rather than performing a dedicated override of the external-library set.

Choose Fabric 256 when: the intent is to upload a single file through the general beta upload call.
Choose this operation when: the intent is specifically to replace the environment's entire external-library set through this dedicated import operation.

### Fabric 260 — Staging_DeleteCustomLibrary

This sibling removes a custom library rather than importing external ones.

Choose Fabric 260 when: the goal is to remove a specific staged custom library.
Choose this operation when: the goal is to replace the whole external-library set.

### Fabric 255 — Staging_Delete_Custom_Library_(beta)

This sibling is the beta variant of deleting a staged library rather than importing external ones.

Choose Fabric 255 when: the goal is to remove a staged library using the beta delete contract.
Choose this operation when: the goal is to replace the whole external-library set.

### Fabric 257 — Staging_ExportExternalLibraries

This sibling exports (reads) the current external libraries as a YML file, rather than importing (writing/replacing) them.

Choose Fabric 257 when: the goal is to read out the current external-library set as a file.
Choose this operation when: the goal is to write a new external-library set into the environment, overriding the old one.

### Fabric 259 — Staging_RemoveExternalLibrary

This sibling removes just one named-and-versioned external library rather than replacing the entire set.

Choose Fabric 259 when: the goal is to remove a single external library while leaving the rest untouched.
Choose this operation when: the goal is to replace the entire external-library set at once from a file.
