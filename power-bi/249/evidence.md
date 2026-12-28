---
plane: PowerBI
spotultra_id: "249"
operation_id: Imports_PostImport
capability: semantic-models/imports/create
method: POST
path: /v1.0/myorg/imports
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 249 — Imports_PostImport

## Spec source

`tools/sources/authoring/semantic-models/actions/imports.json` — the operation located by `"x-spotultra-spotultra-id": "249"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/imports.json` (spec record)

"Creates new content in **My workspace**." (`paths["/v1.0/myorg/imports"]["post"].summary`)
"See the Import Large Files PowerShell script for an example of using this API." (`paths["/v1.0/myorg/imports"]["post"].description`)
Supported content note: same four types (pbix, json, xlsx, rdl) and the same upload/filePath/fileUrl/model.json guidance as the group-scoped sibling, referencing "Create Temporary Upload Location" (`paths["/v1.0/myorg/imports"]["post"].description`) (the My Workspace version) for large files.
Required Scope: "Dataset.ReadWrite.All" (`paths["/v1.0/myorg/imports"]["post"].description`)
Limitations: "Dataflows with service principal aren't supported." (`paths["/v1.0/myorg/imports"]["post"].description`), "Importing a Power BI .pbix file from OneDrive isn't supported." (`paths["/v1.0/myorg/imports"]["post"].description`), "Importing a file that has a protected sensitivity label isn't supported for service principals." (`paths["/v1.0/myorg/imports"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/imports/post-import

No "Permissions" section stating service principal support appears on this page — the group-scoped sibling's page has one.
Interface: `POST https://api.powerbi.com/v1.0/myorg/imports?datasetDisplayName={datasetDisplayName}` with the same optional `nameConflict`, `skipReport`, `overrideReportLabel`, `overrideModelLabel`, `subfolderObjectId` query parameters as the group-scoped variant.
Request body — `ImportInfo`: `connectionType`, `filePath`, `fileUrl`.
Responses: 200 OK or 202 Accepted, both returning an `Import` object.
Sample: `POST .../imports?datasetDisplayName={datasetDisplayName}&nameConflict={nameConflict}` returns 202 Accepted with an `Import` body carrying only `id` (uuid, always present per the contract).

## Request body

The JSON body names a file that is already in the cloud: `filePath` for a workbook in OneDrive
for Business, or `fileUrl` for a large .pbix file in the temporary upload location. The spec
record marks every member optional. A request with neither was refused on PowerBI 195, which
takes the same body; it was not sent here. The spec copy therefore gives `ImportInfo`
`minProperties: 1`, and a request must send at least one member. A file sent as
`multipart/form-data` is not part of the contract.
