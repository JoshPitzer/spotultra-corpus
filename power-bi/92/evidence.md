---
plane: PowerBI
spotultra_id: "92"
operation_id: Datasets_DeleteDataset
capability: semantic-models/semantic-model/delete
method: DELETE
path: /v1.0/myorg/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 92 — Datasets_DeleteDataset

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "92"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Deletes the specified dataset from **My workspace**. (`paths["/v1.0/myorg/datasets/{datasetId}"]["delete"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/datasets/{datasetId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/delete-dataset

Interface: `DELETE https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}`.
Response: 200 OK, no documented response body.
No soft-delete/hard-delete distinction, permission-owner requirement, or service principal profile note is documented on this page (unlike the Fabric sibling, which documents a `hardDelete` option).
