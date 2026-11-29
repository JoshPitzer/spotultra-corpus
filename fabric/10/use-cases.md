---
plane: Fabric
spotultra_id: "10"
operation_id: CustomPools_ListCapacityCustomPools_(beta)
capability: capacities/custom-pools/list
method: GET
path: /v1/capacities/{capacityId}/spark/pools?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 10 — CustomPools_ListCapacityCustomPools_(beta)

## 1. Auditing a capacity's Spark compute footprint

Before a cost review, an admin wants to see every custom Spark pool defined on a capacity, along with each pool's node size and scaling settings, to spot oversized or redundant pools. Listing the capacity's custom pools returns the full set in one pass.

## 2. Finding a pool's ID to act on it

An admin knows a pool by name but not by ID, and needs the ID to call an update or delete operation against it. Listing the capacity's pools surfaces every pool's ID alongside its name so the right one can be picked out.

## 3. Checking whether a capacity has any custom pools

Before enabling a new Spark workload, a team wants to confirm the target capacity doesn't already have conflicting custom pool names. Listing the capacity's custom pools shows what already exists, if anything.
