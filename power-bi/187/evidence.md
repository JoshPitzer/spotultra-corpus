---
plane: PowerBI
spotultra_id: "187"
operation_id: Datasets_GetTablesInGroup
capability: semantic-models/dataset-tables/get-tables
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 187 — Datasets_GetTablesInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-tables.json` — the operation located by `"x-spotultra-spotultra-id": "187"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-tables.json` (spec record)

"Returns a list of tables within the specified dataset from the specified workspace." (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables"]["get"].summary`)
The "Required Scope" section on this page is present but empty — no scope value is stated, unlike the My Workspace sibling's page which states "Dataset.ReadWrite.All or Dataset.Read.All" (`paths["/v1.0/myorg/datasets/{datasetId}/tables"]["get"].description`).
Limitations: "This API call only supports **push datasets**. For a complete list of limitations, see Push datasets limitations." (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables"]["get"].description`)
`groupId` (path, required, string uuid): "The workspace ID" (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables"]["get"].parameters[0].description`). `datasetId` (path, required, string): "The dataset ID" (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables"]["get"].parameters[1].description`).

### https://learn.microsoft.com/en-us/rest/api/power-bi/push-datasets/datasets-get-tables-in-group

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/tables`.
Responses: 200 OK returns a `Tables` object, with the same `Tables`/`Table`/`Column`/`Measure`/`Row`/`ASMashupExpression` shape documented on the My Workspace page.

## Response schema correction

The source record uses `definitions.TableResponse` for successful table reads and updates. Its `required` list contains only `name`; request bodies continue to use `definitions.Table`, which requires both `name` and `columns`. Independent live verification found successful responses with a table name and source array but no columns.
