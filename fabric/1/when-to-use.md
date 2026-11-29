---
plane: Fabric
spotultra_id: "1"
operation_id: Capacities_ListCapacities
capability: capacities/capacities/list
method: GET
path: /v1/capacities
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 1 — Capacities_ListCapacities

## Use this when

- You want to see every Fabric capacity you personally have access to, whether you administer it or just contribute to it.
- You need to check the current state (Active, Inactive, or otherwise) of the capacities available to you before assigning a workspace.
- You're building a picker or dropdown of capacities the signed-in user or service principal can choose from.
- You want to look up a capacity's SKU or Azure region without already knowing its ID.
- You need to page through a large set of capacities you can access, following continuation tokens until the list is exhausted.
- You want to confirm which capacities are ready to use (state Active) versus unavailable (Inactive) from your own vantage point.
