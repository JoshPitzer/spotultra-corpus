---
plane: PowerBI
spotultra_id: "195"
operation_id: Imports_PostImportInGroup
capability: semantic-models/imports/create
method: POST
path: /v1.0/myorg/groups/{groupId}/imports
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 195 — Imports_PostImportInGroup

## 1. Publishing a .pbix file to a team workspace

A developer finishes a Power BI Desktop report and wants to publish it to a shared departmental workspace. Posting the .pbix file as multipart/form-data with a `datasetDisplayName` creates the dataset and report in that workspace.

## 2. Creating a dataflow from a model.json definition in a specific workspace

A data engineer has authored a dataflow's model.json and needs to create it in a team's workspace. Setting `datasetDisplayName` to `model.json` and posting the file creates the dataflow in that workspace, using `nameConflict=Abort` to avoid overwriting an existing one accidentally.

## 3. Importing a large .pbix file into a Premium workspace

Someone with a multi-gigabyte .pbix file needs to get it into a Premium capacity team workspace. After obtaining a temporary upload location's shared access signature URL, they post an `ImportInfo` body with `fileUrl` set to that signature, and a `datasetDisplayName` with a .pbix extension, to create the dataset in that workspace.
