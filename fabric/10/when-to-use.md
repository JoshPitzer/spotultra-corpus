---
plane: Fabric
spotultra_id: "10"
operation_id: CustomPools_ListCapacityCustomPools_(beta)
capability: capacities/custom-pools/list
method: GET
path: /v1/capacities/{capacityId}/spark/pools?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 10 — CustomPools_ListCapacityCustomPools_(beta)

## Use this when

- All custom Spark pools defined on a capacity need to be seen at once.
- A pool's ID needs to be found by browsing the full list rather than already being known.
- An inventory or audit of a capacity's Spark compute configuration is being compiled.
- It needs to be confirmed whether a capacity has any custom pools at all, or how many exist.
- A large capacity's pool list needs to be paged through completely using continuation tokens.
