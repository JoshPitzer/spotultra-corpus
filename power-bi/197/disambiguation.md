---
plane: PowerBI
spotultra_id: "197"
operation_id: Imports_GetImportInGroup
capability: semantic-models/imports/get
method: GET
path: /v1.0/myorg/groups/{groupId}/imports/{importId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 197 — Imports_GetImportInGroup

## Commonly confused with

### PowerBI 251 — Imports_GetImport

This is the identical get-one-import capability, but scoped to the caller's own My Workspace rather than a specific named group.

Choose PowerBI 251 when: checking one import's status in the caller's own My Workspace.
Choose this operation when: checking one import's status in a specific named workspace.

### PowerBI 194 — Imports_GetImportsInGroup

Lists ALL imports for the workspace rather than retrieving ONE by ID.

Choose PowerBI 194 when: you want the full set of imports submitted to a workspace.
Choose this operation when: you already have a specific import's ID and only need that one's details.

### PowerBI 248 — Imports_GetImports

Lists all imports in My Workspace rather than retrieving one from a group.

Choose PowerBI 248 when: listing all of My Workspace's imports.
Choose this operation when: checking one specific import's status in a named workspace.

### PowerBI 195 — Imports_PostImportInGroup

Creates a new import in the workspace rather than reading the status of an existing one.

Choose PowerBI 195 when: uploading a new file to create content in that workspace.
Choose this operation when: checking the status of an import already submitted there.

### PowerBI 249 — Imports_PostImport

Creates a new import in My Workspace rather than reading one from a group.

Choose PowerBI 249 when: uploading a new file to My Workspace.
Choose this operation when: checking one existing import's status in a specific workspace.

### PowerBI 196 — Imports_CreateTemporaryUploadLocationInGroup

Prepares a chunked upload location for a large file in the same workspace, rather than reading an existing import's status.

Choose PowerBI 196 when: staging a large .pbix file before importing it into that workspace.
Choose this operation when: checking the status of an import already submitted to that workspace.

### PowerBI 250 — Imports_CreateTemporaryUploadLocation

Prepares a chunked upload location for a large file in My Workspace, rather than reading an existing import from a group.

Choose PowerBI 250 when: staging a large .pbix upload for My Workspace.
Choose this operation when: checking one existing import's status in a specific workspace.
