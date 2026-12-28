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

## 1. Importing a large personal .pbix file

Someone with a multi-gigabyte .pbix file needs to get it into their Premium-capacity My Workspace. After obtaining a temporary upload location's shared access signature URL, they post an `ImportInfo` body with `fileUrl` set to that signature and a `datasetDisplayName` with a .pbix extension to create the dataset.
