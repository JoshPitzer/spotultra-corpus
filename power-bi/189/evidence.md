---
plane: PowerBI
spotultra_id: "189"
operation_id: Datasets_DeleteRowsInGroup
capability: semantic-models/dataset-tables/delete-rows
method: DELETE
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 189 — Datasets_DeleteRowsInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-tables.json` — the operation located by `"x-spotultra-spotultra-id": "189"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-tables.json` (spec record)

"Deletes all rows from the specified table within the specified dataset from the specified workspace." (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows"]["delete"].summary`)
Limitations: "This API call only supports **push datasets**. For a complete list of limitations, see Push datasets limitations." (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows"]["delete"].description`)
`datasetId` (path, required, string), `groupId` (path, required, string uuid): "The workspace ID" (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows"]["delete"].parameters[0].description`), `tableName` (path, required, string).

### https://learn.microsoft.com/en-us/rest/api/power-bi/push-datasets/datasets-delete-rows-in-group

Required Scope: "Dataset.ReadWrite.All" — the same scope stated on the My Workspace sibling's page.
Interface: `DELETE https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows`.
Responses: 200 OK, no response schema.
Sample request: `DELETE .../groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows` returns status code 200.
