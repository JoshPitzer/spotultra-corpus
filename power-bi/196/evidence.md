---
plane: PowerBI
spotultra_id: "196"
operation_id: Imports_CreateTemporaryUploadLocationInGroup
capability: semantic-models/imports/create-temporary-upload-location
method: POST
path: /v1.0/myorg/groups/{groupId}/imports/createTemporaryUploadLocation
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 196 — Imports_CreateTemporaryUploadLocationInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/imports.json` — the operation located by `"x-spotultra-spotultra-id": "196"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/imports.json` (spec record)

"Creates a temporary blob storage upload location for importing large Power BI .pbix files that are between 1 GB and 10 GB in size." (`paths["/v1.0/myorg/groups/{groupId}/imports/createTemporaryUploadLocation"]["post"].summary`)
Permissions: "This API call can be called by a service principal profile." (`paths["/v1.0/myorg/groups/{groupId}/imports/createTemporaryUploadLocation"]["post"].description`)
Required Scope: "Dataset.ReadWrite.All" (`paths["/v1.0/myorg/groups/{groupId}/imports/createTemporaryUploadLocation"]["post"].description`)
Limitations: "Importing large Power BI .pbix files between 1 GB and 10 GB in size is only available for Premium capacity workspaces." (`paths["/v1.0/myorg/groups/{groupId}/imports/createTemporaryUploadLocation"]["post"].description`)
`groupId` (path, required, uuid): "The workspace ID" (`paths["/v1.0/myorg/groups/{groupId}/imports/createTemporaryUploadLocation"]["post"].parameters[0].description`).
"To import large Power BI .pbix files: 1. Create a temporary upload location using this API call. 1. Upload the Power BI .pbix files using the shared access signature URL from the API call response. 1. Call Post Import In Group, specifying the shared access signature URL in the fileUrl parameter of the request body." (`paths["/v1.0/myorg/groups/{groupId}/imports/createTemporaryUploadLocation"]["post"].description`)
`TemporaryUploadLocation` fields: `url` (required, "The shared access signature URL for the temporary blob storage" (`definitions["TemporaryUploadLocation"].properties.url.description`)), `expirationTime` (required, date-time, "The expiration date and time of the shared access signature URL" (`definitions["TemporaryUploadLocation"].properties.expirationTime.description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/imports/create-temporary-upload-location-in-group

The shared access signature URL this operation returns is the value Post Import In Group later takes as `fileUrl`, once the file has been uploaded to it (the full procedure is quoted from the spec above).
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/imports/createTemporaryUploadLocation`.
Responses: 200 OK returns a `TemporaryUploadLocation` object.
