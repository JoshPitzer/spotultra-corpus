---
plane: PowerBI
spotultra_id: "153"
operation_id: Dataflows_UpdateDataflow
capability: dataflows/dataflows/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 153 — Dataflows_UpdateDataflow

## Operation

PATCH `/v1.0/myorg/groups/{groupId}/dataflows/{dataflowId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation updates the properties, capabilities, and settings of one specific dataflow. The caller identifies the target precisely by naming both the workspace (`groupId`) and the dataflow (`dataflowId`) in the path, then supplies the fields to change in the request body.

The fields that can be changed are the dataflow's `name`, its `description`, whether native queries are allowed (`allowNativeQueries`), and the behavior of its compute engine (`computeEngineBehavior`, one of computeOptimized, computeOn, or computeDisabled). Only the fields supplied in the request are changed; the rest of the dataflow's configuration, including its underlying query definitions, is left untouched by this operation.

## What it returns or changes

This is a write operation: it changes the named dataflow's `name`, `description`, `allowNativeQueries` setting, and/or `computeEngineBehavior` setting in place. A successful call returns `200 OK` with no response body.

## Who can call it and at what scope

The effect is scoped to the single dataflow named by `groupId` and `dataflowId` in the path — it does not affect other dataflows in the workspace or other workspaces. The required scope is Dataflow.ReadWrite.All.

## Limitations

None stated.
