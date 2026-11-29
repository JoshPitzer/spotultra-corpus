---
plane: PowerBI
spotultra_id: "164"
operation_id: Datasets_GetDatasetInGroup
capability: semantic-models/semantic-model/get
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 164 — Datasets_GetDatasetInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "164"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Returns the specified dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}"]["get"].summary`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-dataset-in-group

Permissions: this API call can be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Limitations: caller must have Write permission on the dataset to get full content; a caller with Read permission only gets limited content in response (the documented example with Write permission includes `targetStorageMode`; the read-only example returns only `id` and `name`).
Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}`, with required path parameters `groupId` and `datasetId`.
Response is a single `Dataset` object, same field set as other Dataset-returning endpoints.
