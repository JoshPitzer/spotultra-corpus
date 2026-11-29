---
plane: Fabric
spotultra_id: "257"
operation_id: Staging_ExportExternalLibraries
capability: spark/staging-libraries/export-external-libraries
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/libraries/exportExternalLibraries
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 257 — Staging_ExportExternalLibraries

## Commonly confused with

### Fabric 262 — Staging_ListLibraries

This sibling lists all staged libraries — both custom and external — as structured JSON, rather than exporting just the external ones as a downloadable YML file.

Choose Fabric 262 when: the goal is a structured, in-response inventory of both custom and external staged libraries.
Choose this operation when: the goal is a downloadable environment.yml-style file of external libraries only.

### Fabric 263 — Staging_List_Libraries_(beta)

This sibling is the beta variant of listing all staged libraries (custom and external) rather than exporting external ones as a file.

Choose Fabric 263 when: the goal is the beta-shaped in-response listing of staged libraries.
Choose this operation when: the goal is a downloadable file of external libraries only.

### Fabric 261 — Staging_UploadCustomLibrary

This sibling uploads a custom library file rather than exporting external ones.

Choose Fabric 261 when: the goal is to add a new custom library file.
Choose this operation when: the goal is to retrieve the current external libraries as a file.

### Fabric 256 — Staging_Upload_Custom_Library_(beta)

This sibling is the beta variant of uploading a custom library (or environment.yml) rather than exporting external ones.

Choose Fabric 256 when: the goal is to add a new library or environment.yml using the beta upload contract.
Choose this operation when: the goal is to retrieve the current external libraries as a file.

### Fabric 260 — Staging_DeleteCustomLibrary

This sibling removes a custom library rather than exporting external ones.

Choose Fabric 260 when: the goal is to remove a specific staged custom library.
Choose this operation when: the goal is to retrieve the current external libraries as a file.

### Fabric 255 — Staging_Delete_Custom_Library_(beta)

This sibling is the beta variant of deleting a staged library rather than exporting external ones.

Choose Fabric 255 when: the goal is to remove a staged library using the beta delete contract.
Choose this operation when: the goal is to retrieve the current external libraries as a file.

### Fabric 258 — Staging_ImportExternalLibraries

This sibling imports (writes) an environment.yml of external libraries, overriding the existing set, rather than exporting (reading) the current set.

Choose Fabric 258 when: the goal is to replace the environment's external-library set from a file.
Choose this operation when: the goal is to read out the current external-library set as a file.

### Fabric 259 — Staging_RemoveExternalLibrary

This sibling removes one named-and-versioned external library rather than exporting the full set.

Choose Fabric 259 when: the goal is to remove a single external library entry.
Choose this operation when: the goal is to export the complete external-library set as a file.
