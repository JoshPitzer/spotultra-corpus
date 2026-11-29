---
plane: PowerBI
spotultra_id: "170"
operation_id: Datasets_TakeOverInGroup
capability: semantic-models/dataset-gateways/take-over
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.TakeOver
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 170 — Datasets_TakeOverInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-gateways.json` — the operation located by `"x-spotultra-spotultra-id": "170"` on the PowerBI plane. A full search of this spec file found only one TakeOver-family path, `/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.TakeOver` (operationId `Datasets_TakeOverInGroup`); no non-group-scoped `Default.TakeOver` path or `Datasets_TakeOver` operationId exists anywhere in this file.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-gateways.json` (spec record)

Transfers ownership over the specified dataset to the current authorized user. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.TakeOver"]["post"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.TakeOver"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/take-over-in-group

Permissions: this API call can be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}/Default.TakeOver`, with URI parameters `groupId` (the workspace ID) and `datasetId`.
No request body is documented.
Response: `200 OK`.
A targeted search of learn.microsoft.com turned up no Datasets - Take Over page scoped to My workspace (one without the In Group suffix); the Power BI REST API reference has only the Datasets - Take Over In Group page, which fits the absence of a My-workspace counterpart to this operation.
