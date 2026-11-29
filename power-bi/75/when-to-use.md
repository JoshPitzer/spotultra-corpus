---
plane: PowerBI
spotultra_id: "75"
operation_id: Capacities_GetCapacities
capability: capacities/capacities/list
method: GET
path: /v1.0/myorg/capacities
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 75 — Capacities_GetCapacities

## Use this when

- You're integrating against the Power BI REST API (`api.powerbi.com`) and want the capacities you have access to.
- You need to see your own access right (None, Assign, or Admin) on each capacity you can reach.
- You want a caller-scoped list of capacities, including admins, SKU, region, and state, from the Power BI plane.
- A service principal profile needs to list the capacities it has permission on.
- You want to check capacity access before assigning a workspace via Power BI REST API calls.
