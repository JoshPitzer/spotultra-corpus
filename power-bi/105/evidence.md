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

Scope (page updated 2026-09-15): the semantic model may be in My workspace or in another workspace where the caller holds the needed permissions. The spec copy's summary above still names only My workspace.
Interface: `GET https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/parameters`.
Response `MashupParameters` (OData wrapper) contains `@odata.context` and `value` (array of `MashupParameter`).
`MashupParameter` fields: `name`, `type`, `isRequired`, `currentValue`, `suggestedValues` (array of strings).
Sample response shows parameters whose `type` is Text, DateTime, Logical, Number or Any, each with a `currentValue`; in the contract `name`, `type` (strings) and `isRequired` (boolean) are always present, while `currentValue` (string) and `suggestedValues` (array of strings) are optional.

## Service behaviour

On 2026-12-07 (UTC), in a development tenant, the `id` of each semantic model that Fabric 580 (`Items_ListSemanticModels`) returned equalled the `id` of the same dataset in the Power BI dataset lists (PowerBI 90 for My workspace, PowerBI 160 for other workspaces), for every model compared. Fabric 106 (`Workspaces_ListWorkspaces`) returned My workspace as a workspace with `type` `Personal`, and Fabric 580 listed its models. This operation, called with `datasetId` alone, answered `200` with the model's parameters for models in other workspaces and for one in My workspace. On a push dataset, which Fabric 580 also lists, it answered `200` with an empty `value`. The value source of `datasetId` is therefore the Fabric 580 list of a workspace that Fabric 106 supplies (ruling `M-PBI-DATASET-BY-ID-SEMANTIC-MODELS`).
