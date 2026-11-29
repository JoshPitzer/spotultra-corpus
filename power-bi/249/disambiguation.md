---
plane: PowerBI
spotultra_id: "249"
operation_id: Imports_PostImport
capability: semantic-models/imports/create
method: POST
path: /v1.0/myorg/imports
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 249 — Imports_PostImport

## Commonly confused with

### PowerBI 195 — Imports_PostImportInGroup

This is the identical create-import capability, but scoped to a specific named workspace rather than the caller's own My Workspace; its documentation also states an explicit "Permissions" section describing service principal support, which this My Workspace operation's documentation does not state.

Choose PowerBI 195 when: creating new content in a specific named workspace.
Choose this operation when: creating new content in the caller's own My Workspace.

### PowerBI 194 — Imports_GetImportsInGroup

Lists existing imports for a specific workspace rather than creating one in My Workspace.

Choose PowerBI 194 when: listing existing imports for a specific workspace.
Choose this operation when: uploading a new file to create content in My Workspace.

### PowerBI 248 — Imports_GetImports

Lists existing imports in My Workspace rather than creating a new one.

Choose PowerBI 248 when: you want to see the imports that already exist in My Workspace.
Choose this operation when: you're ready to upload a new file to create content there.

### PowerBI 196 — Imports_CreateTemporaryUploadLocationInGroup

Prepares a chunked upload location for a large file in a specific workspace, distinct from creating content in My Workspace.

Choose PowerBI 196 when: staging a large .pbix upload for a specific workspace.
Choose this operation when: creating content in My Workspace.

### PowerBI 250 — Imports_CreateTemporaryUploadLocation

A preparatory step for LARGE-file uploads (1-10 GB) to My Workspace, distinct from this direct import call.

Choose PowerBI 250 when: you need a shared-access-signature URL to stage a large .pbix file before importing it into My Workspace.
Choose this operation when: you're ready to submit the import itself, either directly uploading a smaller file or referencing a `fileUrl` already obtained.

### PowerBI 197 — Imports_GetImportInGroup

Reads one existing import from a specific workspace rather than creating one in My Workspace.

Choose PowerBI 197 when: checking an import's status in a specific workspace.
Choose this operation when: creating new content in My Workspace.

### PowerBI 251 — Imports_GetImport

Reads one existing import's status in My Workspace rather than creating a new one.

Choose PowerBI 251 when: checking the status of an import you already submitted to My Workspace.
Choose this operation when: you're submitting a brand-new import to My Workspace.
