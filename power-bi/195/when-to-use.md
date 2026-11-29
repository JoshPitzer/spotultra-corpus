---
plane: PowerBI
spotultra_id: "195"
operation_id: Imports_PostImportInGroup
capability: semantic-models/imports/create
method: POST
path: /v1.0/myorg/groups/{groupId}/imports
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 195 — Imports_PostImportInGroup

## Use this when

- You need to upload a Power BI .pbix file, Excel workbook, JSON file, or Paginated Report (.rdl) into a specific named workspace to create new content there.
- You want to create a dataflow in a specific workspace from a model.json file.
- You need to import an Excel file from OneDrive for Business into a specific workspace, referencing it by file path rather than uploading it directly.
- You need to control what happens when the imported content's name conflicts with an existing dataset in that workspace.
- You want to import content while skipping report creation, keeping only the resulting dataset.
- You need to import a large Power BI .pbix file (1-10 GB) into a Premium capacity workspace using a previously created temporary upload location's URL.
