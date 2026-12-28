---
plane: PowerBI
spotultra_id: "249"
operation_id: Imports_PostImport
capability: semantic-models/imports/create
method: POST
path: /v1.0/myorg/imports
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 249 — Imports_PostImport

## Operation

POST `/v1.0/myorg/imports` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation creates new content — a dataset, report, or dataflow — in the caller's own My Workspace by importing a file. This operation sends no file: the call carries only a JSON body, so a .pbix, .json or .rdl file on the person's machine cannot be uploaded with it. Publish an .rdl file with fabric/677 to a named workspace. Microsoft's API supports the same four content types as the group-scoped variant: Power BI .pbix files, JSON files, Excel (.xlsx) files, and Paginated Report (.rdl) files, uploaded as multipart/form-data, referenced from OneDrive for Business via `filePath` (Excel only), or referenced via a `fileUrl` for large .pbix files (1-10 GB, Premium capacity only). Setting `datasetDisplayName` to `model.json` creates a dataflow. `nameConflict` controls what happens on a name collision; `skipReport`, `overrideReportLabel`, `overrideModelLabel`, and `subfolderObjectId` are additional optional controls. Microsoft documents these fields as deprecated: `reports[].users` in the response (documented as empty and to be removed; use power-bi/53 (`Reports_GetReportUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead); `reports[].subscriptions` in the response (documented as empty and to be removed; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) instead); `reports[].subscriptions[].users` in the response (to be removed in an upcoming release; use power-bi/52 (`Reports_GetReportSubscriptionsAsAdmin`) or power-bi/18 (`Dashboards_GetDashboardSubscriptionsAsAdmin`) instead); `datasets[].users` in the response (documented as empty and to be removed; use power-bi/27 (`Datasets_GetDatasetUsersAsAdmin`) or power-bi/61 (`WorkspaceInfo_PostWorkspaceInfo`) instead).

## What it returns or changes

Creates a new dataset (and typically a report) or dataflow in My Workspace from the uploaded or referenced content. Returns 200 OK or 202 Accepted with an `Import` object carrying the new import's `id`. An import answered with 202, or with 200 whose `importState` is still `Publishing`, is followed by PowerBI 251 (`Imports_GetImport`), with the answer's `id` as its `importId` (a 200 that already says `Succeeded` or `Failed` is the outcome, with no read): `importState` `Publishing` means it is still running, `Succeeded` that the content was created and `Failed` that it was not. That read's answer is the result: it lists the datasets and reports the import created.

## Who can call it and at what scope

Scoped to creating content within the caller's own My Workspace. Requires the `Dataset.ReadWrite.All` delegated scope. Unlike the group-scoped sibling, the documentation for this My Workspace operation does not state a "Permissions" section describing service principal support.

## Limitations

Dataflows aren't supported with a service principal caller. Importing a Power BI .pbix file from OneDrive isn't supported. Importing a file with a protected sensitivity label isn't supported for service principals.
