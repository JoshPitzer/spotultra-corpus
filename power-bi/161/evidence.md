---
plane: PowerBI
spotultra_id: "161"
operation_id: Datasets_PostDatasetInGroup
capability: semantic-models/semantic-model/create
method: POST
path: /v1.0/myorg/groups/{groupId}/datasets
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 161 — Datasets_PostDatasetInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "161"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Creates a new dataset in the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets"]["post"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/push-datasets/datasets-post-dataset-in-group

Limitations: this API call only supports **push datasets** (see Push datasets limitations for the complete list).
Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets`, with required path parameter `groupId` (the workspace ID) and optional query parameter `defaultRetentionPolicy` (`None` or `basicFIFO`).
Request body (`CreateDatasetRequest`): `name` (required), `tables` (required array of `Table`), `datasources` (optional), `defaultMode` (optional `DatasetMode`), `relationships` (optional) — the same shape as the My-Workspace variant.
Responses: 201 Created or 202 Accepted, both returning a `Dataset` object; the example response shows `id`, `name`, and `defaultRetentionPolicy`.
