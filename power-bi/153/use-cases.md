---
plane: PowerBI
spotultra_id: "153"
operation_id: Dataflows_UpdateDataflow
capability: dataflows/dataflows/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 153 — Dataflows_UpdateDataflow

## 1. Renaming a dataflow to match a new naming convention

A team adopts a clearer naming standard for its data assets, so an existing dataflow is renamed and given an updated description without recreating it.

## 2. Turning off native queries for a shared dataflow

A workspace administrator wants to prevent a dataflow from issuing native queries against its data source for governance reasons, so `allowNativeQueries` is set to false on the dataflow.

## 3. Optimizing a dataflow's compute engine behavior

A dataflow used heavily downstream is running slowly, so its `computeEngineBehavior` is set to computeOptimized to improve refresh performance.
