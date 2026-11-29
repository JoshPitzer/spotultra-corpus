---
plane: PowerBI
spotultra_id: "250"
operation_id: Imports_CreateTemporaryUploadLocation
capability: semantic-models/imports/create-temporary-upload-location
method: POST
path: /v1.0/myorg/imports/createTemporaryUploadLocation
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 250 — Imports_CreateTemporaryUploadLocation

## 1. Preparing to import a large personal report

Someone has a .pbix file too large for a direct upload and needs it in their Premium-capacity My Workspace. Calling this operation returns a shared access signature URL to upload the file to temporary blob storage.

## 2. Building an automated large-file import pipeline for My Workspace

An engineer automating deployment of large personal Power BI files calls this operation as the first step, using the returned URL and `expirationTime` to schedule the upload before it expires.

## 3. Staging a file upload ahead of a scheduled personal import job

Before a nightly job imports a freshly generated large .pbix file into My Workspace, it first requests a temporary upload location so the file has somewhere to be staged.
