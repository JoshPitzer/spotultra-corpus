---
plane: PowerBI
spotultra_id: "250"
operation_id: Imports_CreateTemporaryUploadLocation
capability: semantic-models/imports/create-temporary-upload-location
method: POST
path: /v1.0/myorg/imports/createTemporaryUploadLocation
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 250 — Imports_CreateTemporaryUploadLocation

## Use this when

- You need to import a Power BI .pbix file between 1 GB and 10 GB in size into your own My Workspace on Premium capacity.
- You're building an automated pipeline to stage a large .pbix file before calling the import API for My Workspace.
- You need a shared access signature URL and its expiration time to upload a large file to blob storage ahead of importing it into My Workspace.
