---
plane: PowerBI
spotultra_id: "165"
operation_id: Datasets_UpdateDatasetInGroup
capability: semantic-models/semantic-model/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 165 — Datasets_UpdateDatasetInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "165"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Updates the properties for the specified dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}"]["patch"].summary`)
Permissions: the user must be the dataset owner. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}"]["patch"].description`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/update-dataset-in-group

Interface: `PATCH https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}`, with required path parameters `groupId` and `datasetId`.
Request body (`UpdateDatasetRequest`) accepts the same two optional fields as the My-Workspace variant: `queryScaleOutSettings` and `targetStorageMode`.
Response: 200 OK with no documented response body.
Examples shown: `PATCH .../groups/{groupId}/datasets/{datasetId}` bodies that set only `targetStorageMode` (optional string), one to `PremiumFiles` and one to `Abf`, and one that sets only `queryScaleOutSettings` (optional `autoSyncReadOnlyReplicas` boolean and `maxReadOnlyReplicas` integer), each answered with 200 — identical example shapes to the My-Workspace variant, applied to a group-scoped path.
