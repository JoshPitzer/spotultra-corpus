---
plane: PowerBI
spotultra_id: "188"
operation_id: Datasets_PutTableInGroup
capability: semantic-models/dataset-tables/put-table
method: PUT
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 188 — Datasets_PutTableInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-tables.json` — the operation located by `"x-spotultra-spotultra-id": "188"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-tables.json` (spec record)

"Updates the metadata and schema for the specified table within the specified dataset from the specified workspace." (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}"]["put"].summary`)
Limitations: "This API call only supports **push datasets**." (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}"]["put"].description`)
`datasetId` (path, required, string), `groupId` (path, required, string uuid): "The workspace ID" (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}"]["put"].parameters[0].description`), `tableName` (path, required, string).

### https://learn.microsoft.com/en-us/rest/api/power-bi/push-datasets/datasets-put-table-in-group

Required Scope: "Dataset.ReadWrite.All" — the same scope stated on the My Workspace sibling's page.
Interface: `PUT https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}`.
Request body: same `Table` object shape as the My Workspace variant.
Responses: 200 OK returns a `Table` object.
Sample request: `PUT .../groups/{groupId}/datasets/{datasetId}/tables/{tableName}` with a `Table` body (required `name` string and `columns` array whose items require `name` and `dataType`), returning 200 with a `Table` object carrying the table `name`.

## Response schema correction

The source record uses `definitions.TableResponse` for successful table reads and updates. Its `required` list contains only `name`; request bodies continue to use `definitions.Table`, which requires both `name` and `columns`. Independent live verification found successful responses with a table name and source array but no columns.
