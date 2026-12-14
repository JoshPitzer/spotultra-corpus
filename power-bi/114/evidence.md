---
plane: PowerBI
spotultra_id: "114"
operation_id: Datasets_GetTables
capability: semantic-models/dataset-tables/get-tables
method: GET
path: /v1.0/myorg/datasets/{datasetId}/tables
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 114 — Datasets_GetTables

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-tables.json` — the operation located by `"x-spotultra-spotultra-id": "114"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-tables.json` (spec record)

"Returns a list of tables within the specified dataset from **My workspace**." (`paths["/v1.0/myorg/datasets/{datasetId}/tables"]["get"].summary`)
Required Scope: "Dataset.ReadWrite.All or Dataset.Read.All" (`paths["/v1.0/myorg/datasets/{datasetId}/tables"]["get"].description`)
Limitations: "This API call only supports **push datasets**. For a complete list of limitations, see Push datasets limitations." (`paths["/v1.0/myorg/datasets/{datasetId}/tables"]["get"].description`)
`datasetId` (path, required, string): "The dataset ID" (`paths["/v1.0/myorg/datasets/{datasetId}/tables"]["get"].parameters[0].description`).
`Tables` fields: `@odata.context` (OData context), `value` (array of `TableResponse`, "The Power BI tables" (`definitions["Tables"].properties.value.description`)).
`TableResponse` fields: `name` (required, pattern-constrained string), `columns` (optional, array of `Column`), `rows` (array of `Row`), `measures` (array of `Measure`), `isHidden` (boolean, "Optional. Whether this dataset table is hidden." (`definitions["Table"].properties.isHidden.description`)), `description` (string), `source` (array of `ASMashupExpression`).
`Column` fields: `name` (required), `dataType` (required), `formatString`, `sortByColumn`, `dataCategory`, `isHidden` ("The default is `false`." (`definitions["Column"].properties.isHidden.description`)), `summarizeBy`.
`Measure` fields: `name` (required), `expression` (required, "A valid DAX expression" (`definitions["Measure"].properties.expression.description`)), `formatString`, `description`, `isHidden`.

### https://learn.microsoft.com/en-us/rest/api/power-bi/push-datasets/datasets-get-tables

Interface: `GET https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/tables`.
Responses: 200 OK returns a `Tables` object.

## Response schema correction

The source record uses `definitions.TableResponse` for successful table reads and updates. Its `required` list contains only `name`; request bodies continue to use `definitions.Table`, which requires both `name` and `columns`. Independent live verification found successful responses with a table name and source array but no columns.
