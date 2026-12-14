---
plane: PowerBI
spotultra_id: "94"
operation_id: Datasets_UpdateDataset
capability: semantic-models/semantic-model/update
method: PATCH
path: /v1.0/myorg/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 94 — Datasets_UpdateDataset

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "94"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Updates the properties for the specified dataset from **My workspace**. (`paths["/v1.0/myorg/datasets/{datasetId}"]["patch"].summary`)
Permissions: the user must be the dataset owner. (`paths["/v1.0/myorg/datasets/{datasetId}"]["patch"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/datasets/{datasetId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/update-dataset

Interface: `PATCH https://api.powerbi.com/v1.0/myorg/datasets/{datasetId}`.
Request body (`UpdateDatasetRequest`) accepts exactly two optional fields: `queryScaleOutSettings` (`autoSyncReadOnlyReplicas`, `maxReadOnlyReplicas`) and `targetStorageMode` (the dataset storage mode, e.g. `PremiumFiles` for large-dataset storage or `Abf` for small-dataset storage). No other fields — including the dataset's name, description, or schema — are part of this request body.
Response: 200 OK with no documented response body.
Examples shown: changing the optional string `targetStorageMode` to `PremiumFiles` (large-dataset storage), changing it to `Abf` (small-dataset storage), and updating `queryScaleOutSettings` (`autoSyncReadOnlyReplicas` boolean, `maxReadOnlyReplicas` integer from -1 to 64).

## Observed write scope

An independent actual request through this individual route succeeded against an accessible named-workspace resource, with separate group ownership checks and a fresh state readback. The scope guidance reflects that write-specific evidence. It does not infer write access from related GET behavior or establish arbitrary workspace access.
