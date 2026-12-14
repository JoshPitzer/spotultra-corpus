---
plane: PowerBI
spotultra_id: "115"
operation_id: Datasets_PutTable
capability: semantic-models/dataset-tables/put-table
method: PUT
path: /v1.0/myorg/datasets/{datasetId}/tables/{tableName}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 115 — Datasets_PutTable

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-tables.json` — the operation located by `"x-spotultra-spotultra-id": "115"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-tables.json` (spec record)

"Updates the metadata and schema for the specified table within the specified dataset from **My workspace**." (`paths["/v1.0/myorg/datasets/{datasetId}/tables/{tableName}"]["put"].summary`)
Required Scope: "Dataset.ReadWrite.All" (`paths["/v1.0/myorg/datasets/{datasetId}/tables/{tableName}"]["put"].description`)
Limitations: "This API call only supports **push datasets**." (`paths["/v1.0/myorg/datasets/{datasetId}/tables/{tableName}"]["put"].description`)
`datasetId` (path, required, string): "The dataset ID" (`paths["/v1.0/myorg/datasets/{datasetId}/tables/{tableName}"]["put"].parameters[0].description`). `tableName` (path, required, string): "The table name" (`paths["/v1.0/myorg/datasets/{datasetId}/tables/{tableName}"]["put"].parameters[1].description`).

### https://learn.microsoft.com/en-us/rest/api/power-bi/push-datasets/datasets-put-table

Interface: `PUT https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/tables/{tableName}`.
Request body — `Table` object: `columns` (required, array of `Column`), `name` (required, pattern-constrained string), `description`, `isHidden`, `measures` (array of `Measure`), `rows` (array of `Row`), `source` (array of `ASMashupExpression`).
Responses: 200 OK returns a `Table` object.
Sample request: `PUT /v1.0/myorg/datasets/{datasetId}/tables/{tableName}` with a `Table` body carrying the required `name` (string) and `columns` (array of objects with required `name` and `dataType` strings), including an added column entry, returning 200 with a `Table` object showing its `name` (string, always present).

## Response schema correction

The source record uses `definitions.TableResponse` for successful table reads and updates. Its `required` list contains only `name`; request bodies continue to use `definitions.Table`, which requires both `name` and `columns`. Independent live verification found successful responses with a table name and source array but no columns.
