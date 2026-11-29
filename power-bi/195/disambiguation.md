---
plane: PowerBI
spotultra_id: "195"
operation_id: Imports_PostImportInGroup
capability: semantic-models/imports/create
method: POST
path: /v1.0/myorg/groups/{groupId}/imports
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 195 — Imports_PostImportInGroup

## Commonly confused with

### PowerBI 249 — Imports_PostImport

This is the identical create-import capability, but scoped to the caller's own My Workspace rather than a specific named group.

Choose PowerBI 249 when: creating new content in the caller's own My Workspace.
Choose this operation when: creating new content in a specific named workspace.

### PowerBI 194 — Imports_GetImportsInGroup

Lists existing imports for the workspace rather than creating a new one.

Choose PowerBI 194 when: you want to see the imports that already exist for a workspace.
Choose this operation when: you're uploading a new file to create content in that workspace.

### PowerBI 248 — Imports_GetImports

Lists existing imports in My Workspace rather than creating one in a group.

Choose PowerBI 248 when: listing My Workspace's existing imports.
Choose this operation when: creating new content in a specific named workspace.

### PowerBI 196 — Imports_CreateTemporaryUploadLocationInGroup

A preparatory step for LARGE-file uploads (1-10 GB) to the same workspace, distinct from this direct import call, which is used for files under that threshold or once a temporary location's URL is already in hand.

Choose PowerBI 196 when: you need a shared-access-signature URL to stage a large .pbix file before importing it.
Choose this operation when: you're ready to submit the import itself — either directly uploading a smaller file, or referencing a `fileUrl` already obtained from the temporary upload location.

### PowerBI 250 — Imports_CreateTemporaryUploadLocation

The My-Workspace-scoped variant of preparing a large-file upload location.

Choose PowerBI 250 when: staging a large .pbix upload for My Workspace.
Choose this operation when: creating content in a specific named workspace.

### PowerBI 197 — Imports_GetImportInGroup

Reads one existing import's status rather than creating a new one.

Choose PowerBI 197 when: checking the status of an import you already submitted to a workspace.
Choose this operation when: you're submitting a brand-new import to that workspace.

### PowerBI 251 — Imports_GetImport

Reads one existing import from My Workspace rather than creating one in a group.

Choose PowerBI 251 when: checking an import's status in My Workspace.
Choose this operation when: creating new content in a specific named workspace.
