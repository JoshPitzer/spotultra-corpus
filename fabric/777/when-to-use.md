---
plane: Fabric
spotultra_id: "777"
operation_id: PoolActivations_GetPoolActivation
capability: spark/environment/get-pool-activation
method: GET
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/poolActivations/{activationId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 777 — PoolActivations_GetPoolActivation

## Use this when

- I have a pool activation ID and want its full details.
- I need to know how many clusters of an activation became ready, were acquired by sessions, or failed to provision.
- I want to see the driver and executor sizing and executor count an activation actually ran with.
- I'm investigating why a live pool activation was cancelled or failed.
