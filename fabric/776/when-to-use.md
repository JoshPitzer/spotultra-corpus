---
plane: Fabric
spotultra_id: "776"
operation_id: PoolActivations_ListPoolActivations
capability: spark/environment/list-pool-activations
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/poolActivations
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 776 — PoolActivations_ListPoolActivations

## Use this when

- I want to see the history of live pool activations for a Spark environment.
- I need to find activations that failed or were cancelled, using a state filter.
- I want to know whether a live pool activation is in progress right now before relying on pre-hydrated clusters.
- I need the job instance ID of a particular activation so I can look at its details.
- I'm checking which runtime version and hydration settings recent activations ran with.
