---
plane: Fabric
spotultra_id: "777"
operation_id: PoolActivations_GetPoolActivation
capability: spark/environment/get-pool-activation
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/poolActivations/{activationId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 777 — PoolActivations_GetPoolActivation

## Commonly confused with

### Fabric 776 — PoolActivations_ListPoolActivations

`fabric/776` lists an environment's activations with summary fields and can filter by state; this operation returns one activation with its Spark configuration and resource counts.

Choose Fabric 776 when: you don't have an activation ID yet or want to scan many activations.

### Fabric 368 — JobScheduler_GetItemJobInstance

`fabric/368` gets one job instance of any item through the generic job scheduler; this operation returns an environment pool activation with live-pool-specific diagnostics.

Choose Fabric 368 when: you are tracking a job run of an arbitrary item rather than a live pool activation.

### Fabric 252 — Published_GetSparkCompute

`fabric/252` returns the compute settings currently published to the environment; this operation shows the configuration a specific past or running activation used.

Choose Fabric 252 when: you want the environment's current published compute, not one activation's record.
