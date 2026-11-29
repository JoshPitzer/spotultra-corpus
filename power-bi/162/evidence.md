---
plane: PowerBI
spotultra_id: "162"
operation_id: Datasets_GetDatasetToDataflowsLinksInGroup
capability: semantic-models/semantic-model/dataset-dataflow-links
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/upstreamDataflows
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 162 — Datasets_GetDatasetToDataflowsLinksInGroup

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "162"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Returns a list of upstream dataflows for datasets from the specified workspace. (`paths["/v1.0/myorg/groups/{groupId}/datasets/upstreamDataflows"]["get"].summary`)
Required Scope: Dataset.ReadWrite.All or Dataset.Read.All. (`paths["/v1.0/myorg/groups/{groupId}/datasets/upstreamDataflows"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/datasets/get-dataset-to-dataflows-links-in-group

Permissions: this API call can be called by a service principal profile (see Service principal profiles in Power BI Embedded).
Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/datasets/upstreamDataflows`, with required path parameter `groupId` (the workspace ID). The path ends in the fixed segment `upstreamDataflows` rather than a `{datasetId}`, so the call covers every dataset in the workspace at once rather than one dataset at a time.
Response `DatasetToDataflowLinksResponse` object wraps a `value` array of `DatasetToDataflowLinkResponse` objects, each with `dataflowObjectId`, `datasetObjectId`, and `workspaceObjectId`. No other dataset properties (name, refresh status, storage mode, and so on) are part of this response — only the lineage link triples.
No specific limitations, pagination, or preview notes are stated on this page.
