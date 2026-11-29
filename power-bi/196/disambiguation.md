---
plane: PowerBI
spotultra_id: "196"
operation_id: Imports_CreateTemporaryUploadLocationInGroup
capability: semantic-models/imports/create-temporary-upload-location
method: POST
path: /v1.0/myorg/groups/{groupId}/imports/createTemporaryUploadLocation
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 196 — Imports_CreateTemporaryUploadLocationInGroup

## Commonly confused with

### PowerBI 250 — Imports_CreateTemporaryUploadLocation

This is the identical create-temporary-upload-location capability, but scoped to the caller's own My Workspace rather than a specific named group.

Choose PowerBI 250 when: staging a large .pbix upload for the caller's own My Workspace.
Choose this operation when: staging a large .pbix upload for a specific named workspace.

### PowerBI 195 — Imports_PostImportInGroup

A direct small-file import post to the same workspace, not a chunked-upload preparatory step; it's also the call made after this one, using the `fileUrl` this operation returns.

Choose PowerBI 195 when: you're ready to submit the actual import — either a direct smaller-file upload, or the follow-up call referencing a `fileUrl` this operation already produced.
Choose this operation when: you need to obtain a shared-access-signature URL to stage a large .pbix file before that import call.

### PowerBI 249 — Imports_PostImport

A direct small-file import post to the caller's own My Workspace, not a chunked-upload preparatory step for a specific workspace.

Choose PowerBI 249 when: submitting a direct import into My Workspace.
Choose this operation when: staging a large .pbix file for import into a specific named workspace.

### PowerBI 194 — Imports_GetImportsInGroup

Lists existing imports for the workspace rather than provisioning an upload location.

Choose PowerBI 194 when: you want to see imports already submitted to a workspace.
Choose this operation when: you need to stage a new large .pbix file before importing it.

### PowerBI 248 — Imports_GetImports

Lists existing imports in My Workspace rather than provisioning an upload location in a group.

Choose PowerBI 248 when: listing My Workspace's existing imports.
Choose this operation when: staging a large .pbix upload for a specific workspace.

### PowerBI 197 — Imports_GetImportInGroup

Reads one existing import's status rather than provisioning an upload location.

Choose PowerBI 197 when: checking the status of an import already submitted to a workspace.
Choose this operation when: you need a temporary location to stage a new large file before importing it.

### PowerBI 251 — Imports_GetImport

Reads one existing import from My Workspace rather than provisioning an upload location in a group.

Choose PowerBI 251 when: checking an import's status in My Workspace.
Choose this operation when: staging a large .pbix upload for a specific workspace.
