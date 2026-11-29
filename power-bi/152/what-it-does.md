---
plane: PowerBI
spotultra_id: "152"
operation_id: Dataflows_GetDataflow
capability: dataflows/dataflows/get
method: GET
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 152 — Dataflows_GetDataflow

## Operation

GET `/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation exports the definition of one specific dataflow to a JSON file. The caller identifies the target precisely by naming both the workspace (`groupId`) and the dataflow (`dataflowId`) in the path, and the response is the dataflow's exported definition file itself rather than a metadata summary.

Unlike listing dataflows in a workspace, this operation is scoped to exactly one dataflow and returns the underlying JSON definition that describes how the dataflow is built — its queries, entities, and structure — rather than a short set of descriptive properties.

## What it returns or changes

The response body is the exported JSON definition file for the named dataflow (response type `file`). This is a read-only operation; it does not change any tenant state.

## Who can call it and at what scope

The response is scoped to the single dataflow named by `groupId` and `dataflowId` in the path. It can be called by a service principal profile. The required scope is Dataflow.ReadWrite.All or Dataflow.Read.All.

## Limitations

None stated.
