---
plane: PowerBI
spotultra_id: "93"
operation_id: Datasets_GetDataset
capability: semantic-models/semantic-model/get
method: GET
path: /v1.0/myorg/datasets/{datasetId}
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 93 — Datasets_GetDataset

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "93"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Returns the specified dataset from **My workspace**. (`paths["/v1.0/myorg/datasets/{datasetId}"]["get"].summary`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/datasets/{datasetId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-dataset

Interface: `GET https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}`, with required path parameter `datasetId`.
Response is a single `Dataset` object; the documented example includes `id`, `name`, `addRowsAPIEnabled`, `configuredBy`, `isRefreshable`, `isEffectiveIdentityRequired`, `isEffectiveIdentityRolesRequired`, and `isOnPremGatewayRequired`.
No mention of service principal profile support or a read/write content-limitation note on this page (both appear only on the group-scoped sibling).
