---
plane: Fabric
spotultra_id: "777"
operation_id: PoolActivations_GetPoolActivation
capability: spark/environment/get-pool-activation
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/poolActivations/{activationId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 777 — PoolActivations_GetPoolActivation

## Operation

GET `/v1/workspaces/{workspaceId}/environments/{environmentId}/poolActivations/{activationId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Gets the details of one pool activation of a Fabric environment's custom live pool, including the Spark configuration it used and a count of its resources by lifecycle status.

The activation is identified by `activationId` within the environment named by `workspaceId` and `environmentId`.

## What it returns or changes

This is a read operation and changes nothing. The 200 response carries everything a list entry carries (`jobInstanceId`, `name`, `capacityId`, `state`, scheduled and actual start and end times, `isRecurring`, `cancellationReason`, `jobType`, `runtimeVersion`, `maxClustersToHydrate`, `clusterIdleTimeout`, `customLivePoolLifespan`) plus `poolName`, a `sparkConfiguration` object (`numExecutors`, `isDynamicAllocationEnabled`, `driverMemory`, `driverCores`, `executorMemory`, `executorCores`) and a `resourceStatusSummary` with counts of resources that are `starting`, `ready`, `acquired`, `stopping`, `deactivated`, `expired`, `cancelled` and `failed`.

## Who can call it and at what scope

The call is scoped to one environment item in one workspace. The caller needs read permission on the environment item. Delegated scopes: Environment.Read.All, Environment.ReadWrite.All, Item.Read.All or Item.ReadWrite.All. Users, service principals and managed identities are all supported.

## Limitations

A 429 response carries a `Retry-After` header giving the wait in seconds. Documented errors include `SparkCoreItemNotFound` when the environment does not exist and `SparkCoreJobNotFound` when the activation does not exist. No preview or beta status is stated.
