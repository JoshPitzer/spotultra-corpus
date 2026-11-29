---
plane: PowerBI
spotultra_id: "105"
operation_id: Datasets_GetParameters
capability: semantic-models/dataset-datasources/get-parameters
method: GET
path: /v1.0/myorg/datasets/{datasetId}/parameters
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 105 — Datasets_GetParameters

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-datasources.json` — the operation located by `"x-spotultra-spotultra-id": "105"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-datasources.json` (spec record)

Returns a list of parameters for the specified dataset from **My workspace**. (`paths["/v1.0/myorg/datasets/{datasetId}/parameters"]["get"].summary`)
Required Scope: Dataset.Read.All or Dataset.ReadWrite.All. (`paths["/v1.0/myorg/datasets/{datasetId}/parameters"]["get"].description`)
Limitations: datasets with SQL, Oracle, Teradata, and SAP HANA DirectQuery connections aren't supported; datasets created or modified using the public XMLA endpoint aren't supported. (`paths["/v1.0/myorg/datasets/{datasetId}/parameters"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-parameters

Interface: `GET https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/parameters`.
Response `MashupParameters` (OData wrapper) contains `@odata.context` and `value` (array of `MashupParameter`).
`MashupParameter` fields: `name`, `type`, `isRequired`, `currentValue`, `suggestedValues` (array of strings).
Sample response shows parameters whose `type` is Text, DateTime, Logical, Number or Any, each with a `currentValue`; in the contract `name`, `type` (strings) and `isRequired` (boolean) are always present, while `currentValue` (string) and `suggestedValues` (array of strings) are optional.
