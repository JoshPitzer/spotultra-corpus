---
plane: PowerBI
spotultra_id: "195"
operation_id: Imports_PostImportInGroup
capability: semantic-models/imports/create
method: POST
path: /v1.0/myorg/groups/{groupId}/imports
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 195 — Imports_PostImportInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/imports.json` — the operation located by `"x-spotultra-spotultra-id": "195"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/imports.json` (spec record)

"Creates new content in the specified workspace." (`paths["/v1.0/myorg/groups/{groupId}/imports"]["post"].summary`)
Supported content note: "Power BI .pbix files" (`paths["/v1.0/myorg/groups/{groupId}/imports"]["post"].description`), "JSON files (.json)" (`paths["/v1.0/myorg/groups/{groupId}/imports"]["post"].description`), "Excel files (.xlsx)" (`paths["/v1.0/myorg/groups/{groupId}/imports"]["post"].description`), "Report Definition Language files (.rdl)" (`paths["/v1.0/myorg/groups/{groupId}/imports"]["post"].description`).
"To import a file, specify the content type multipart/form-data ... To import a Paginated Report(.rdl) file, include the .rdl file extension in the name specified by datasetDisplayName ... To import an .xlsx file from OneDrive for Business, include the content type application/json ... Include ImportInfo with filePath ... To import large Power BI .pbix files that are between 1 GB and 10 GB in size, see Create Temporary Upload Location In Group ... This is only supported for Premium capacity workspaces. ... To create a dataflow from a model.json file, set datasetDisplayName to model.json." (`paths["/v1.0/myorg/groups/{groupId}/imports"]["post"].description`)
Permissions: "This API call can be called by a service principal profile." (`paths["/v1.0/myorg/groups/{groupId}/imports"]["post"].description`)
Required Scope: "Dataset.ReadWrite.All" (`paths["/v1.0/myorg/groups/{groupId}/imports"]["post"].description`)
Limitations: "Dataflows with service principal aren't supported." (`paths["/v1.0/myorg/groups/{groupId}/imports"]["post"].description`)
Limitations: "Importing a Power BI .pbix file from OneDrive isn't supported." (`paths["/v1.0/myorg/groups/{groupId}/imports"]["post"].description`)
Limitations: "Importing a file that has a protected sensitivity label isn't supported for service principals." (`paths["/v1.0/myorg/groups/{groupId}/imports"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/imports/post-import-in-group

Limitations: only workspaces on Premium capacity accept an import whose file comes from a temporary upload location (`fileUrl`); for an Excel workbook pulled from OneDrive for Business with `filePath`, the import does not accept `datasetDisplayName`.
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/imports?datasetDisplayName={datasetDisplayName}` with optional `nameConflict`, `skipReport`, `overrideReportLabel`, `overrideModelLabel`, `subfolderObjectId`.
`groupId` (path, required, uuid). `datasetDisplayName` (query, required, string). `nameConflict` (query, optional, enum: Ignore/Abort/Overwrite/CreateOrOverwrite/GenerateUniqueName; default Ignore). `skipReport` (query, optional, boolean). `overrideReportLabel`/`overrideModelLabel` (query, optional, boolean, service default `true`). `subfolderObjectId` (query, optional, uuid).
Request body — `ImportInfo`: `connectionType`, `filePath`, `fileUrl`.
Responses: 200 OK or 202 Accepted, both returning an `Import` object.
Sample: `POST .../groups/{groupId}/imports?datasetDisplayName={datasetDisplayName}&nameConflict={nameConflict}&skipReport={skipReport}` (`datasetDisplayName` required string, `nameConflict` optional enum, `skipReport` optional boolean) returns 202 with an `Import` object carrying only its `id` (string, uuid).

## Request body

The JSON body names a file that is already in the cloud: `filePath` for a workbook in OneDrive
for Business, or `fileUrl` for a large .pbix file in the temporary upload location. The spec
record marks every member optional. On 2026-12-28 (UTC), in a development tenant, a request with
neither was refused twice with 400 `BadRequestException`. The spec copy therefore gives
`ImportInfo` `minProperties: 1`, and a request must send at least one member. A file sent as
`multipart/form-data` is not part of the contract.
