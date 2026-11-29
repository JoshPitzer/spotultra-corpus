---
plane: PowerBI
spotultra_id: "35"
operation_id: Datasets_GetDatasetToDataflowsLinksInGroupAsAdmin
capability: tenant-inventory-audit/admin-group-contents/dataset-dataflow-links
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/datasets/upstreamDataflows
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 35 — Datasets_GetDatasetToDataflowsLinksInGroupAsAdmin

## 1. Mapping dataset-to-dataflow lineage across a workspace

A tenant administrator needs a complete map of which datasets in a workspace pull data from which dataflows, for a data lineage exercise. This operation returns every dataset-to-dataflow link in the workspace in a single call.

## 2. Assessing the blast radius of a dataflow change

Before modifying a dataflow, an administrator needs to know every dataset in the workspace that depends on it, so no downstream report breaks unexpectedly. This operation surfaces every `datasetObjectId` linked to the dataflow in question via `dataflowObjectId`.

## 3. Building a workspace-wide dependency inventory

As part of a governance review, an administrator wants a compact, workspace-wide inventory of dataset-to-dataflow relationships without querying each dataset's upstream dataflows individually. This operation returns that inventory directly, scoped to one workspace.
