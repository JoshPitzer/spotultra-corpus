---
plane: PowerBI
spotultra_id: "250"
operation_id: Imports_CreateTemporaryUploadLocation
capability: semantic-models/imports/create-temporary-upload-location
method: POST
path: /v1.0/myorg/imports/createTemporaryUploadLocation
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 250 — Imports_CreateTemporaryUploadLocation

## Commonly confused with

### PowerBI 196 — Imports_CreateTemporaryUploadLocationInGroup

This is the identical create-temporary-upload-location capability, but scoped to a specific named workspace rather than the caller's own My Workspace; its documentation also states an explicit "Permissions" section describing service principal support, which this My Workspace operation's documentation does not state.

Choose PowerBI 196 when: staging a large .pbix upload for a specific named workspace.
Choose this operation when: staging a large .pbix upload for the caller's own My Workspace.

### PowerBI 195 — Imports_PostImportInGroup

A direct small-file import post to a specific workspace, not a chunked-upload preparatory step.

Choose PowerBI 195 when: submitting a direct import to a specific named workspace.
Choose this operation when: staging a large .pbix file for import into My Workspace.

### PowerBI 249 — Imports_PostImport

A direct small-file import post, and also the follow-up call that uses the `fileUrl` this operation returns.

Choose PowerBI 249 when: you're ready to submit the actual import into My Workspace — either a direct smaller-file upload, or the follow-up call referencing a `fileUrl` this operation already produced.
Choose this operation when: you need to obtain a shared-access-signature URL to stage a large .pbix file before that import call.

### PowerBI 194 — Imports_GetImportsInGroup

Lists existing imports for a specific workspace rather than provisioning an upload location for My Workspace.

Choose PowerBI 194 when: listing existing imports for a specific workspace.
Choose this operation when: staging a large .pbix upload for My Workspace.

### PowerBI 248 — Imports_GetImports

Lists existing imports in My Workspace rather than provisioning an upload location.

Choose PowerBI 248 when: you want to see imports already submitted to My Workspace.
Choose this operation when: you need to stage a new large .pbix file before importing it.

### PowerBI 197 — Imports_GetImportInGroup

Reads one existing import's status from a specific workspace rather than provisioning an upload location.

Choose PowerBI 197 when: checking an import's status in a specific workspace.
Choose this operation when: staging a large .pbix upload for My Workspace.

### PowerBI 251 — Imports_GetImport

Reads one existing import's status in My Workspace rather than provisioning an upload location.

Choose PowerBI 251 when: checking the status of an import already submitted to My Workspace.
Choose this operation when: you need a temporary location to stage a new large file before importing it.
