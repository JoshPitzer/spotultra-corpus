---
plane: PowerBI
spotultra_id: "190"
operation_id: Datasets_PostRowsInGroup
capability: semantic-models/dataset-tables/post-rows
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 190 — Datasets_PostRowsInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-tables.json` — the operation located by `"x-spotultra-spotultra-id": "190"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-tables.json` (spec record)

"Adds new data rows to the specified table within the specified dataset from the specified workspace." (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows"]["post"].summary`)
Limitations: "This API call only supports **push datasets**." (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows"]["post"].description`) and "See Power BI REST API limitations." (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows"]["post"].description`)
`datasetId` (path, required, string), `groupId` (path, required, string uuid): "The workspace ID" (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows"]["post"].parameters[0].description`), `tableName` (path, required, string).

### https://learn.microsoft.com/en-us/rest/api/power-bi/push-datasets/datasets-post-rows-in-group

Required Scope: "Dataset.ReadWrite.All" — the same scope stated on the My Workspace sibling's page.
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows`.
Request body — `PostRowsRequest`: `rows` (object array, key-value formatted row data).
Responses: 200 OK, no response schema.
Sample request body (a `rows` array of objects, optional in the contract) posted to `.../groups/{groupId}/datasets/{datasetId}/tables/{tableName}/rows`, returning status code 200.
