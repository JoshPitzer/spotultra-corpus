---
plane: PowerBI
spotultra_id: "250"
operation_id: Imports_CreateTemporaryUploadLocation
capability: semantic-models/imports/create-temporary-upload-location
method: POST
path: /v1.0/myorg/imports/createTemporaryUploadLocation
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 250 — Imports_CreateTemporaryUploadLocation

## Spec source

`tools/sources/authoring/semantic-models/actions/imports.json` — the operation located by `"x-spotultra-spotultra-id": "250"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/imports.json` (spec record)

"Creates a temporary blob storage upload location for importing large Power BI .pbix files that are between 1 GB and 10 GB in size." (`paths["/v1.0/myorg/imports/createTemporaryUploadLocation"]["post"].summary`)
"To import large Power BI .pbix files:" (`paths["/v1.0/myorg/imports/createTemporaryUploadLocation"]["post"].description`)
Step 1: "Create a temporary upload location using this API call." (`paths["/v1.0/myorg/imports/createTemporaryUploadLocation"]["post"].description`)
Step 2: "Upload the Power BI .pbix files using the shared access signature URL from the API call response." (`paths["/v1.0/myorg/imports/createTemporaryUploadLocation"]["post"].description`)
Step 3: "Call Post Import In Group, specifying the shared access signature URL in the `fileUrl` parameter of the request body." (`paths["/v1.0/myorg/imports/createTemporaryUploadLocation"]["post"].description`)
"See the Import Large Files PowerShell script for an example of using this API." (`paths["/v1.0/myorg/imports/createTemporaryUploadLocation"]["post"].description`)
Required Scope: "Dataset.ReadWrite.All" (`paths["/v1.0/myorg/imports/createTemporaryUploadLocation"]["post"].description`)
Limitations: "Importing large Power BI .pbix files between 1 GB and 10 GB in size is only available for Premium capacity workspaces." (`paths["/v1.0/myorg/imports/createTemporaryUploadLocation"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/imports/create-temporary-upload-location

On this My Workspace page, the link behind Post Import In Group in the third step leads to Post Import, the My Workspace counterpart of that call.
No "Permissions" section stating service principal support appears on this page — the group-scoped sibling's page has one.
Interface: `POST https://api.powerbi.com/v1.0/myorg/imports/createTemporaryUploadLocation`. No path parameters.
Responses: 200 OK returns a `TemporaryUploadLocation` object: `url` (required), `expirationTime` (required, date-time).
