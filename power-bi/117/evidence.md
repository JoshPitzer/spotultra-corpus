---
plane: PowerBI
spotultra_id: "117"
operation_id: Datasets_PostRows
capability: semantic-models/dataset-tables/post-rows
method: POST
path: /v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 117 — Datasets_PostRows

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-tables.json` — the operation located by `"x-spotultra-spotultra-id": "117"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-tables.json` (spec record)

"Adds new data rows to the specified table within the specified dataset from **My workspace**." (`paths["/v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows"]["post"].summary`)
Required Scope: "Dataset.ReadWrite.All" (`paths["/v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows"]["post"].description`)
Limitations: "This API call only supports **push datasets**." (`paths["/v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows"]["post"].description`) and "See Power BI REST API limitations." (`paths["/v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows"]["post"].description`)
Request body — `PostRowsRequest`: `rows` (object array, "An array of data rows pushed to a dataset table. Each element is a collection of properties represented using key-value format." (`definitions["PostRowsRequest"].properties.rows.description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/push-datasets/datasets-post-rows

Interface: `POST https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows`.
`datasetId` (path, required, string), `tableName` (path, required, string).
Responses: 200 OK, no response schema.
Sample request: `POST /v1.0/myorg/datasets/{datasetId}/tables/{tableName}/rows` with a body whose `rows` member (array of objects) holds one object per row keyed by column name, returning status code 200.
