---
plane: PowerBI
spotultra_id: "249"
operation_id: Imports_PostImport
capability: semantic-models/imports/create
method: POST
path: /v1.0/myorg/imports
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 249 — Imports_PostImport

## Use this when

- You need to upload a Power BI .pbix file, Excel workbook, JSON file, or Paginated Report (.rdl) into your own My Workspace to create new content.
- You want to create a dataflow in your My Workspace from a model.json file.
- You need to import an Excel file from OneDrive for Business into My Workspace by file path rather than uploading it directly.
- You need to control what happens when the imported content's name conflicts with an existing dataset in My Workspace.
- You want to import content into My Workspace while skipping report creation.
- You need to import a large Power BI .pbix file (1-10 GB) into a Premium-capacity My Workspace using a previously created temporary upload location's URL.
