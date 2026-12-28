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

## 1. Importing a large .pbix file into a Premium workspace

Someone with a multi-gigabyte .pbix file needs to get it into a Premium capacity team workspace. After obtaining a temporary upload location's shared access signature URL, they post an `ImportInfo` body with `fileUrl` set to that signature, and a `datasetDisplayName` with a .pbix extension, to create the dataset in that workspace.
