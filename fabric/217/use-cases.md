---
plane: Fabric
spotultra_id: "217"
operation_id: Items_GetDataflow
capability: dataflows/dataflows/get
method: GET
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 217 — Items_GetDataflow

## 1. Confirming a dataflow's folder placement

A workspace administrator wants to verify which folder a particular Dataflow item currently lives in, so they retrieve the item's properties by its workspace and dataflow ID.

## 2. Checking a dataflow's sensitivity label before sharing

Before granting broader access to a dataflow, a data owner checks its current `sensitivityLabel` to confirm it's classified correctly.

## 3. Verifying a dataflow's display name before referencing it

An automation script needs to confirm the exact display name of a Dataflow item it's about to reference downstream, so it retrieves the item's properties by ID first.
