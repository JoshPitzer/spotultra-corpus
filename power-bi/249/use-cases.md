---
plane: PowerBI
spotultra_id: "249"
operation_id: Imports_PostImport
capability: semantic-models/imports/create
method: POST
path: /v1.0/myorg/imports
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 249 — Imports_PostImport

## 1. Publishing a personal .pbix file

A developer finishes a Power BI Desktop report and wants to publish it to their own My Workspace. Posting the .pbix file as multipart/form-data with a `datasetDisplayName` creates the dataset and report there.

## 2. Creating a dataflow from a model.json definition in My Workspace

Someone has authored a dataflow's model.json and wants it created in their personal workspace. Setting `datasetDisplayName` to `model.json` and posting the file creates the dataflow, using `nameConflict=Abort` to avoid an accidental overwrite.

## 3. Importing a large personal .pbix file

Someone with a multi-gigabyte .pbix file needs to get it into their Premium-capacity My Workspace. After obtaining a temporary upload location's shared access signature URL, they post an `ImportInfo` body with `fileUrl` set to that signature and a `datasetDisplayName` with a .pbix extension to create the dataset.
