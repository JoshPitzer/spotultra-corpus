---
plane: Fabric
spotultra_id: "469"
operation_id: Items_ListMLExperiments
capability: ml/ml-experiment/list
method: GET
path: /v1/workspaces/{workspaceId}/mlExperiments
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 469 — Items_ListMLExperiments

## 1. Building an inventory of ML experiments in a workspace

A data science lead wants to know how many ML Experiment items exist across a workspace before deciding which ones to keep, archive, or clean up. Listing the workspace's ML experiments returns every item's display name and ID in one call, giving the lead the full inventory to work from.

## 2. Finding an experiment's ID to use in another call

Someone knows an experiment's display name from the Fabric portal but needs its item ID and internal MLflow experiment ID to reference it in a downstream request. Listing the workspace's ML experiments and matching on `displayName` surfaces the `id` and `properties.mlFlowExperimentId` needed.

## 3. Populating a workspace picker for ML experiments

An internal tool that lets users browse ML assets needs to show all the ML Experiment items available in a chosen workspace, optionally narrowed to a specific folder. This operation supplies that list, including pagination for workspaces with many experiments.
