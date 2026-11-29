---
plane: Fabric
spotultra_id: "776"
operation_id: PoolActivations_ListPoolActivations
capability: spark/environment/list-pool-activations
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/poolActivations
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 776 — PoolActivations_ListPoolActivations

## 1. Finding failed live pool activations

A Spark platform owner hears that sessions started slowly overnight and suspects the environment's live pool did not hydrate. They call `fabric/776` with `filter` set to `state eq 'Failed'` to list only failed activations, then pass the `jobInstanceId` of the most recent one to `fabric/777` to see how its clusters ended up.

## 2. Checking that a pool is active before a batch window

Before a scheduled batch window, an operator lists the environment's activations with `fabric/776`, filtering on `state eq 'InProgress'`. An entry with no `endDateTime` confirms a live pool is running; if none is found, they review the environment's published compute with `fabric/252` before starting the jobs.

## 3. Reporting activation history per environment

A capacity administrator builds a weekly report of live pool usage. For each environment found with `fabric/243`, they page through `fabric/776` using the continuation token and record each activation's capacity, start and end times, state and cancellation reason.
