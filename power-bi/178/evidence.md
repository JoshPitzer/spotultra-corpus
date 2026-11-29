---
plane: PowerBI
spotultra_id: "178"
operation_id: Datasets_GetParametersInGroup
capability: semantic-models/dataset-datasources/get-parameters
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/parameters
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 178 — Datasets_GetParametersInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-datasources.json` — the operation located by `"x-spotultra-spotultra-id": "178"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-datasources.json` (spec record)

Returns a list of parameters for the specified dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/parameters"]["get"].summary`)
Required Scope: Dataset.Read.All or Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/parameters"]["get"].description`)
Limitations: datasets with SQL, Oracle, Teradata, and SAP HANA DirectQuery connections aren't supported; datasets created or modified using the public XMLA endpoint aren't supported. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/parameters"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-parameters-in-group

Permissions: this API call can be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/parameters`, with URI parameters `groupId` (the workspace ID) and `datasetId`.
Response `MashupParameters` (OData wrapper) contains `@odata.context` and `value` (array of `MashupParameter`).
`MashupParameter` fields: `name`, `type`, `isRequired`, `currentValue`, `suggestedValues`.
Sample response is a `value` array of `MashupParameter` objects whose `type` is Text, DateTime, Logical, Number or Any, each with `name` and `type` (strings), `isRequired` (boolean) and a `currentValue` that is a string whatever the `type`.
