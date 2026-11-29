---
plane: PowerBI
spotultra_id: "162"
operation_id: Datasets_GetDatasetToDataflowsLinksInGroup
capability: semantic-models/semantic-model/dataset-dataflow-links
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/upstreamDataflows
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 162 — Datasets_GetDatasetToDataflowsLinksInGroup

## Operation

GET `/v1.0/myorg/groups/{groupId}/datasets/upstreamDataflows` — PowerBI plane, `api.powerbi.com`.

## What it does

Returns the lineage links between datasets and their upstream dataflows within a specific, named Power BI workspace, using Power BI's classic REST API. This is not a lookup of dataset properties at all — it answers a different question: for the datasets in this workspace, which dataflows do they pull data from? The path targets the whole workspace's datasets at once (the fixed `upstreamDataflows` segment, not a `{datasetId}`), so a single call surfaces every dataset-to-dataflow dependency in the workspace rather than requiring one call per dataset.

## What it returns or changes

Returns a `DatasetToDataflowLinksResponse` object with a `value` array of link objects, each containing `dataflowObjectId`, `datasetObjectId`, and `workspaceObjectId`. No dataset properties such as name, refresh status, or storage mode are included — only the identifiers describing which dataset depends on which dataflow. No tenant state changes — this is a read-only lineage query.

## Who can call it and at what scope

Scoped to the datasets within the single named workspace identified by `groupId` — there is no My-Workspace equivalent of this call and no Fabric REST API equivalent in this same operation family. The required scope is `Dataset.ReadWrite.All` or `Dataset.Read.All`. This call can also be made by a service principal profile, relevant for Power BI Embedded multi-tenancy solutions.

## Limitations

None stated.
