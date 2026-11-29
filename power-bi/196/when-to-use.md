---
plane: PowerBI
spotultra_id: "196"
operation_id: Imports_CreateTemporaryUploadLocationInGroup
capability: semantic-models/imports/create-temporary-upload-location
method: POST
path: /v1.0/myorg/groups/{groupId}/imports/createTemporaryUploadLocation
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 196 — Imports_CreateTemporaryUploadLocationInGroup

## Use this when

- You need to import a Power BI .pbix file between 1 GB and 10 GB in size into a specific named workspace on Premium capacity.
- You're building an automated pipeline to stage a large .pbix file before calling the import API for a specific workspace.
- You need a shared access signature URL and its expiration time to upload a large file to blob storage ahead of importing it into a workspace.
