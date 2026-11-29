---
plane: PowerBI
spotultra_id: "194"
operation_id: Imports_GetImportsInGroup
capability: semantic-models/imports/list
method: GET
path: /v1.0/myorg/groups/{groupId}/imports
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 194 — Imports_GetImportsInGroup

## Commonly confused with

### PowerBI 248 — Imports_GetImports

This is the identical list-imports capability, but scoped to the caller's own My Workspace rather than a specific named group.

Choose PowerBI 248 when: you want to list imports submitted to the caller's own My Workspace.
Choose this operation when: you want to list imports submitted to a specific named workspace.

### PowerBI 195 — Imports_PostImportInGroup

Creates (uploads) a new import into the specified workspace rather than listing existing ones.

Choose PowerBI 195 when: you're uploading a new file to create content in a specific workspace.
Choose this operation when: you want to see the imports that already exist for that workspace.

### PowerBI 249 — Imports_PostImport

Creates a new import in the caller's own My Workspace rather than listing a group's imports.

Choose PowerBI 249 when: uploading a new file into My Workspace.
Choose this operation when: listing existing imports for a specific named workspace.

### PowerBI 196 — Imports_CreateTemporaryUploadLocationInGroup

A preparatory step for uploading a LARGE file (1-10 GB) in chunks to the specified workspace, distinct from listing imports.

Choose PowerBI 196 when: you need a temporary blob storage location to stage a large .pbix upload for a specific workspace.
Choose this operation when: you want to see the workspace's existing import history and status, not prepare a new upload.

### PowerBI 250 — Imports_CreateTemporaryUploadLocation

The My-Workspace-scoped variant of preparing a large-file upload location.

Choose PowerBI 250 when: preparing a large-file upload location for My Workspace.
Choose this operation when: listing existing imports for a specific named workspace.

### PowerBI 197 — Imports_GetImportInGroup

Retrieves ONE specific import's status and details rather than listing ALL imports for the workspace.

Choose PowerBI 197 when: you already know an import's ID and want just that one import's status.
Choose this operation when: you want the full list of imports for a workspace.

### PowerBI 251 — Imports_GetImport

Retrieves one specific import from the caller's own My Workspace rather than listing a group's imports.

Choose PowerBI 251 when: checking one import's status in My Workspace.
Choose this operation when: listing all imports for a specific named workspace.
