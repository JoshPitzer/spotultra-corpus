---
plane: Fabric
spotultra_id: "776"
operation_id: PoolActivations_ListPoolActivations
capability: spark/environment/list-pool-activations
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/poolActivations
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 776 — PoolActivations_ListPoolActivations

## Commonly confused with

### Fabric 777 — PoolActivations_GetPoolActivation

`fabric/777` returns one activation by its ID with extra diagnostics (Spark configuration and resource status counts); this operation lists activations with only the summary fields.

Choose Fabric 777 when: you already have an activation ID and need its Spark configuration or resource breakdown.

### Fabric 367 — JobScheduler_ListItemJobInstances

`fabric/367` lists job instances of any Fabric item through the generic job scheduler; this operation is specific to environments and returns live pool activation records with hydration settings.

Choose Fabric 367 when: you want the job run history of an item through the general job scheduler rather than the environment's pool activations.

### Fabric 597 — CustomPools_ListWorkspaceCustomPools

`fabric/597` lists the Spark custom pools defined in a workspace (their configuration); this operation lists the runs of an environment's live pool, not pool definitions.

Choose Fabric 597 when: you want the pool definitions configured in a workspace, not activation history.

### Fabric 252 — Published_GetSparkCompute

`fabric/252` returns the Spark compute settings published to the environment; this operation reports what the live pool actually did over time.

Choose Fabric 252 when: you need the environment's configured compute, not a record of activations.
