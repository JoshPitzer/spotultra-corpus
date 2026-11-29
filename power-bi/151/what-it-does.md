---
plane: PowerBI
spotultra_id: "151"
operation_id: Dataflows_DeleteDataflow
capability: dataflows/dataflows/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 151 — Dataflows_DeleteDataflow

## Operation

DELETE `/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation deletes one specific dataflow from Power BI data prep storage. The caller identifies the target precisely by naming both the workspace (`groupId`) and the dataflow (`dataflowId`) in the path. The deletion removes not just the dataflow's entry but its definition file and model as well, so nothing of the dataflow remains in storage afterward.

Because both the workspace and the dataflow are required path parameters, this operation only ever affects the one dataflow named — it cannot delete a group of dataflows or an entire workspace's worth in a single call.

## What it returns or changes

This is a write operation that removes tenant state: the named dataflow, its definition file, and its model are deleted from Power BI data prep storage. A successful call returns `200 OK` with no response body.

## Who can call it and at what scope

The effect is scoped to the single dataflow named by `groupId` and `dataflowId` in the path — it does not affect other dataflows in the workspace or other workspaces. It can be called by a service principal profile. The required scope is Dataflow.ReadWrite.All.

## Limitations

None stated.
