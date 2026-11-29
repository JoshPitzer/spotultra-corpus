---
plane: PowerBI
spotultra_id: "116"
operation_id: Datasets_DeleteRows
capability: semantic-models/dataset-tables/delete-rows
method: DELETE
path: /v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 116 — Datasets_DeleteRows

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-tables.json` — the operation located by `"x-spotultra-spotultra-id": "116"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-tables.json` (spec record)

"Deletes all rows from the specified table within the specified dataset from **My workspace**." (`paths["/v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows"]["delete"].summary`)
Required Scope: "Dataset.ReadWrite.All" (`paths["/v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows"]["delete"].description`)
Limitations: "This API call only supports **push datasets**. For a complete list of limitations, see Push datasets limitations." (`paths["/v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows"]["delete"].description`)
`datasetId` (path, required, string): "The dataset ID" (`paths["/v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows"]["delete"].parameters[0].description`). `tableName` (path, required, string): "The table name" (`paths["/v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows"]["delete"].parameters[1].description`).

### https://learn.microsoft.com/en-us/rest/api/power-bi/push-datasets/datasets-delete-rows

Interface: `DELETE https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows`.
Responses: 200 OK, no response schema.
Sample request: `DELETE /v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows` with no request body returns status code 200.
