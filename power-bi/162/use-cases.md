---
plane: PowerBI
spotultra_id: "162"
operation_id: Datasets_GetDatasetToDataflowsLinksInGroup
capability: semantic-models/semantic-model/dataset-dataflow-links
method: GET
path: /v1.0/myorg/groups/{groupId}/datasets/upstreamDataflows
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 162 — Datasets_GetDatasetToDataflowsLinksInGroup

## 1. Assessing impact before changing a dataflow

A data engineer is about to modify a shared dataflow's schema and wants to know which datasets in the workspace would be affected. They call this operation to get the full set of dataset-to-dataflow links for the workspace before making the change.

## 2. Building a workspace-wide lineage map

A governance tool builds a lineage diagram showing how datasets in a workspace depend on dataflows. It calls this operation once per workspace to pull all the links in a single response, rather than checking each dataset individually.

## 3. Investigating a broken report after a dataflow was deleted

After a report starts failing, a support engineer suspects an upstream dataflow was removed. They call this operation on the report's workspace to see which dataflow the underlying dataset was linked to and confirm the dependency.
