---
plane: PowerBI
spotultra_id: "196"
operation_id: Imports_CreateTemporaryUploadLocationInGroup
capability: semantic-models/imports/create-temporary-upload-location
method: POST
path: /v1.0/myorg/groups/{groupId}/imports/createTemporaryUploadLocation
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 196 — Imports_CreateTemporaryUploadLocationInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/imports/createTemporaryUploadLocation` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation creates a temporary blob storage location for staging a large Power BI .pbix file — one between 1 GB and 10 GB — before importing it into a specific named workspace. It is the first of a three-step process: create this temporary location, upload the .pbix file to the shared access signature URL it returns, then call Post Import In Group with that URL set as the `fileUrl` in the import request body. It does not itself import or create any dataset, report, or dataflow — it only provisions somewhere to put the file first.

## What it returns or changes

Returns a `TemporaryUploadLocation` object containing the shared access signature `url` for the temporary blob storage and the `expirationTime` after which that URL is no longer valid. No dataset, report, or workspace content is created by this call itself.

## Who can call it and at what scope

Scoped to provisioning an upload location tied to the workspace identified by `groupId`. Per the documentation, it can be called by a service principal profile (see Service principal profiles in Power BI Embedded). Requires the `Dataset.ReadWrite.All` delegated scope.

## Limitations

Importing large Power BI .pbix files between 1 GB and 10 GB in size — the purpose this temporary location serves — is only available for Premium capacity workspaces.
