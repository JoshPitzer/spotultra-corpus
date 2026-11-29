---
plane: PowerBI
spotultra_id: "251"
operation_id: Imports_GetImport
capability: semantic-models/imports/get
method: GET
path: /v1.0/myorg/imports/{importId}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 251 — Imports_GetImport

## Commonly confused with

### PowerBI 197 — Imports_GetImportInGroup

This is the identical get-one-import capability, but scoped to a specific named workspace rather than the caller's own My Workspace; its documentation also states an explicit "Permissions" section describing service principal support, which this My Workspace operation's documentation does not state.

Choose PowerBI 197 when: checking one import's status in a specific named workspace.
Choose this operation when: checking one import's status in the caller's own My Workspace.

### PowerBI 194 — Imports_GetImportsInGroup

Lists all imports for a specific workspace rather than retrieving one from My Workspace.

Choose PowerBI 194 when: listing all imports for a specific workspace.
Choose this operation when: checking one specific import's status in My Workspace.

### PowerBI 248 — Imports_GetImports

Lists ALL imports in My Workspace rather than retrieving ONE by ID.

Choose PowerBI 248 when: you want the full set of imports in My Workspace.
Choose this operation when: you already have a specific import's ID and only need that one's details.

### PowerBI 195 — Imports_PostImportInGroup

Creates a new import in a specific workspace rather than reading one from My Workspace.

Choose PowerBI 195 when: uploading a new file to a specific workspace.
Choose this operation when: checking one existing import's status in My Workspace.

### PowerBI 249 — Imports_PostImport

Creates a new import in My Workspace rather than reading the status of an existing one.

Choose PowerBI 249 when: uploading a new file to create content in My Workspace.
Choose this operation when: checking the status of an import already submitted there.

### PowerBI 196 — Imports_CreateTemporaryUploadLocationInGroup

Prepares a chunked upload location for a large file in a specific workspace, rather than reading an existing import from My Workspace.

Choose PowerBI 196 when: staging a large .pbix upload for a specific workspace.
Choose this operation when: checking one existing import's status in My Workspace.

### PowerBI 250 — Imports_CreateTemporaryUploadLocation

Prepares a chunked upload location for a large file in My Workspace, rather than reading an existing import's status.

Choose PowerBI 250 when: staging a large .pbix file before importing it into My Workspace.
Choose this operation when: checking the status of an import already submitted to My Workspace.
