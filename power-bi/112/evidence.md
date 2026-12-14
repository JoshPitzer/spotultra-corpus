---
plane: PowerBI
spotultra_id: "112"
operation_id: Datasets_CancelRefresh
capability: semantic-models/dataset-refresh/cancel-refresh
method: DELETE
path: /v1.0/myorg/datasets/{datasetId}/refreshes/{refreshId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 112 — Datasets_CancelRefresh

## Spec source

`tools/sources/authoring/semantic-models/actions/dataset-refresh.json` — the operation located by `"x-spotultra-spotultra-id": "112"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/dataset-refresh.json` (spec record)

Cancels the specified refresh operation for the specified dataset from My workspace. (`paths["/v1.0/myorg/datasets/{datasetId}/refreshes/{refreshId}"]["delete"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/datasets/{datasetId}/refreshes/{refreshId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/cancel-refresh

Interface: `DELETE https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}/refreshes/{refreshId}`.
URI parameters: `datasetId` (path, required, string, uuid) — the dataset ID; `refreshId` (path, required, string, uuid) — the refresh ID.
Response: 200 OK, no response body.
No `Permissions` or `Limitations` section is stated on this page (unlike the group-scoped variant, which notes it can be called by a service principal profile).

## Observed write scope

An independent actual request through this individual route succeeded against an accessible named-workspace resource, with separate group ownership checks and a fresh state readback. The scope guidance reflects that write-specific evidence. It does not infer write access from related GET behavior or establish arbitrary workspace access.
