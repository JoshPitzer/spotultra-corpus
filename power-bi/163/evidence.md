---
plane: PowerBI
spotultra_id: "163"
operation_id: Datasets_DeleteDatasetInGroup
capability: semantic-models/semantic-model/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/datasets/{datasetId}
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 163 — Datasets_DeleteDatasetInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "163"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Deletes the specified dataset from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}"]["delete"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/{datasetId}"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/delete-dataset-in-group

Permissions: this API call can be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Interface: `DELETE https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/{datasetId}`, with required path parameters `groupId` and `datasetId`.
Response: 200 OK, no documented response body.
No soft-delete/hard-delete distinction is documented on this page (unlike the Fabric sibling, which documents a `hardDelete` option).
