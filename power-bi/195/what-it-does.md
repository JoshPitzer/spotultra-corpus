---
plane: PowerBI
spotultra_id: "195"
operation_id: Imports_PostImportInGroup
capability: semantic-models/imports/create
method: POST
path: /v1.0/myorg/groups/{groupId}/imports
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 195 — Imports_PostImportInGroup

## Operation

POST `/v1.0/myorg/groups/{groupId}/imports` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation creates new content — a dataset, report, or dataflow — in a specific named workspace (group) by importing a file. This operation sends no file: the call carries only a JSON body, so a .pbix, .json or .rdl file on the person's machine cannot be uploaded with it. Publish an .rdl file with fabric/677, or fabric/679 for an existing report. Microsoft's API supports four content types: Power BI .pbix files, JSON files, Excel (.xlsx) files, and Paginated Report (.rdl) files. Depending on the source, the file is either uploaded directly as multipart/form-data, referenced from OneDrive for Business via a `filePath` in the request body (Excel only), or referenced via a `fileUrl` shared-access-signature pointing at a temporary blob location for large .pbix files between 1 GB and 10 GB (Premium capacity workspaces only). Setting `datasetDisplayName` to `model.json` creates a dataflow rather than a dataset and report. The caller controls what happens on a name collision via the `nameConflict` query parameter, and can optionally skip report creation, control report or model relabeling on republish, or target a specific subfolder. Microsoft documents these fields as deprecated: `reports[].users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `reports[].subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `reports[].subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead); `datasets[].users` in the response (documented as empty and to be removed; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

## What it returns or changes

Creates a new dataset (and typically a report) or dataflow in the specified workspace, from the uploaded or referenced content. Returns 200 OK or 202 Accepted with an `Import` object describing the new import; the documented sample responses show just the import's `id` while processing continues asynchronously. An import answered with 202, or with 200 whose `importState` is still `Publishing`, is followed by PowerBI 197 (`Imports_GetImportInGroup`), with the answer's `id` as its `importId` and the same `groupId` (a 200 that already says `Succeeded` or `Failed` is the outcome, with no read): `importState` `Publishing` means it is still running, `Succeeded` that the content was created and `Failed` that it was not. That read's answer is the result: it lists the datasets and reports the import created.

## Who can call it and at what scope

Scoped to creating content within the single workspace identified by `groupId`. Per the documentation, it can be called by a service principal profile (see Service principal profiles in Power BI Embedded). Requires the `Dataset.ReadWrite.All` delegated scope.

## Limitations

Dataflows can't be used when the caller is a service principal. A Power BI .pbix file can't be imported from OneDrive. Service principals can't import a file that carries a protected sensitivity label. Using a temporary upload location, meant for large .pbix files of 1-10 GB, works only in a workspace on Premium capacity. When an Excel workbook from OneDrive for Business is imported through `filePath`, the `datasetDisplayName` parameter can't be used.
