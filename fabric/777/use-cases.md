---
plane: Fabric
spotultra_id: "777"
operation_id: PoolActivations_GetPoolActivation
capability: spark/environment/get-pool-activation
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/poolActivations/{activationId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 777 — PoolActivations_GetPoolActivation

## 1. Diagnosing a partially hydrated pool

Users report that only some sessions started instantly. An engineer lists recent activations with `fabric/776`, then calls `fabric/777` for the latest one. The `resourceStatusSummary` shows several resources counted as `failed` and few as `ready`, which explains the slow sessions.

## 2. Confirming the Spark sizing an activation used

After changing the environment's compute and publishing it, an administrator wants proof that new activations use the new sizing. They read the published compute with `fabric/252` and compare it with the `sparkConfiguration` returned by `fabric/777` for an activation started after the publish.

## 3. Explaining a cancelled activation

An operations dashboard shows an activation in the `Cancelled` state. The on-call engineer calls `fabric/777` with its ID to read the `cancellationReason`, the scheduled and actual times and the resource counts, and records them in the incident note.
