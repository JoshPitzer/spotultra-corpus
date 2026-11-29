---
plane: PowerBI
spotultra_id: "248"
operation_id: Imports_GetImports
capability: semantic-models/imports/list
method: GET
path: /v1.0/myorg/imports
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 248 — Imports_GetImports

## Commonly confused with

### PowerBI 194 — Imports_GetImportsInGroup

This is the identical list-imports capability, but scoped to a specific named workspace (group) rather than the caller's own My Workspace; its documentation also states it can be called by a service principal profile and cites the OneDrive .pbix import limitation, neither of which this My Workspace operation's own documentation states.

Choose PowerBI 194 when: you want to list imports submitted to a specific named workspace.
Choose this operation when: you want to list imports submitted to the caller's own My Workspace.

### PowerBI 195 — Imports_PostImportInGroup

Creates a new import in a specific workspace rather than listing My Workspace imports.

Choose PowerBI 195 when: uploading a new file into a specific named workspace.
Choose this operation when: listing existing imports in My Workspace.

### PowerBI 249 — Imports_PostImport

Creates a new import in My Workspace rather than listing existing ones.

Choose PowerBI 249 when: uploading a new file into My Workspace.
Choose this operation when: you want to see the imports that already exist in My Workspace.

### PowerBI 196 — Imports_CreateTemporaryUploadLocationInGroup

Prepares a chunked upload location for a large file in a specific workspace, distinct from listing My Workspace imports.

Choose PowerBI 196 when: staging a large .pbix upload for a specific workspace.
Choose this operation when: listing existing imports in My Workspace.

### PowerBI 250 — Imports_CreateTemporaryUploadLocation

Prepares a chunked upload location for a large file in My Workspace, distinct from listing imports.

Choose PowerBI 250 when: staging a large .pbix upload for My Workspace.
Choose this operation when: you want the list of imports already submitted to My Workspace.

### PowerBI 197 — Imports_GetImportInGroup

Retrieves one specific import from a specific workspace rather than listing all of My Workspace's imports.

Choose PowerBI 197 when: checking one import's status in a specific named workspace.
Choose this operation when: listing all imports in My Workspace.

### PowerBI 251 — Imports_GetImport

Retrieves ONE specific import from My Workspace rather than listing ALL of them.

Choose PowerBI 251 when: you already know an import's ID in My Workspace and want just that one's status.
Choose this operation when: you want the full list of imports in My Workspace.
