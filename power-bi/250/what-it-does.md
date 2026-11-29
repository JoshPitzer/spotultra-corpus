---
plane: PowerBI
spotultra_id: "250"
operation_id: Imports_CreateTemporaryUploadLocation
capability: semantic-models/imports/create-temporary-upload-location
method: POST
path: /v1.0/myorg/imports/createTemporaryUploadLocation
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 250 — Imports_CreateTemporaryUploadLocation

## Operation

POST `/v1.0/myorg/imports/createTemporaryUploadLocation` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation creates a temporary blob storage location for staging a large Power BI .pbix file — one between 1 GB and 10 GB — before importing it into the caller's own My Workspace. It is the first of a three-step process: create this location, upload the .pbix file to the returned shared access signature URL, then call Post Import with that URL as the `fileUrl` in the request body. It does not itself create any dataset, report, or dataflow.

## What it returns or changes

Returns a `TemporaryUploadLocation` object with the shared access signature `url` and its `expirationTime`. No dataset, report, or workspace content is created by this call itself.

## Who can call it and at what scope

Scoped to provisioning an upload location for the caller's own My Workspace. Requires the `Dataset.ReadWrite.All` delegated scope. Unlike the group-scoped sibling, the documentation for this My Workspace operation does not state a "Permissions" section describing service principal support.

## Limitations

Importing large Power BI .pbix files between 1 GB and 10 GB in size is only available for Premium capacity workspaces.
