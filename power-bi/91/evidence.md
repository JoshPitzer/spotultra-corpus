---
plane: PowerBI
spotultra_id: "91"
operation_id: Datasets_PostDataset
capability: semantic-models/semantic-model/create
method: POST
path: /v1.0/myorg/datasets
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 91 — Datasets_PostDataset

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "91"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Creates a new dataset on **My workspace**. (`paths["/v1.0/myorg/datasets"]["post"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/datasets"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/push-datasets/datasets-post-dataset

Limitations: this API call only supports **push datasets** (see Push datasets limitations for the complete list).
Interface: `POST https://api.powerbi.com/v1.0/myorg/datasets`, with optional query parameter `defaultRetentionPolicy` (`None` or `basicFIFO`).
Request body (`CreateDatasetRequest`): `name` (required), `tables` (required array of `Table`, each with `columns`, optional `measures`, `rows`, `source`), `datasources` (optional), `defaultMode` (optional `DatasetMode`: `AsAzure`, `AsOnPrem`, `Push`, `Streaming`, `PushStreaming`), `relationships` (optional).
Responses: 201 Created or 202 Accepted, both returning a `Dataset` object; the example response shows `id` (string, always present) and `name` (optional string), and also `defaultRetentionPolicy`, which the contract's `Dataset` response does not list (in the contract it is only an optional query parameter).
