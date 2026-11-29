---
plane: PowerBI
spotultra_id: "196"
operation_id: Imports_CreateTemporaryUploadLocationInGroup
capability: semantic-models/imports/create-temporary-upload-location
method: POST
path: /v1.0/myorg/groups/{groupId}/imports/createTemporaryUploadLocation
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 196 — Imports_CreateTemporaryUploadLocationInGroup

## 1. Preparing to import a large report into a Premium team workspace

A data team has a .pbix file too large for a direct upload and needs to get it into their Premium-capacity departmental workspace. Calling this operation returns a shared access signature URL they can use to upload the file to temporary blob storage.

## 2. Building an automated large-file import pipeline for a workspace

An engineer automating deployment of large Power BI files to a specific workspace calls this operation as the first step of the pipeline, using the returned URL and `expirationTime` to schedule the upload before it expires.

## 3. Staging a file upload ahead of a scheduled import job

Before a nightly job imports a freshly generated large .pbix file into a workspace, it first requests a temporary upload location so the file has somewhere to be staged, then proceeds to upload and import within the URL's expiration window.
