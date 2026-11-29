---
plane: PowerBI
spotultra_id: "77"
operation_id: Capacities_GetWorkloads
capability: capacities/workloads/list
method: GET
path: /v1.0/myorg/capacities/{capacityId}/Workloads
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 77 — Capacities_GetWorkloads

## Commonly confused with

### PowerBI 78 — Capacities_GetWorkload

This id lists all workloads on the capacity in one call; sibling 78 retrieves a single named workload's state.

Choose PowerBI 78 when: you already know the specific workload name and only need that one workload's state.
Choose this operation when: you need the state of every workload on the capacity without naming each one.

### PowerBI 79 — Capacities_PatchWorkload

This id only reads workload state and changes nothing; sibling 79 updates a single workload's enabled/disabled state and memory percentage.

Choose PowerBI 79 when: you need to enable, disable, or change the memory allocation of a specific workload.
Choose this operation when: you only need to see the current state of the capacity's workloads, not change it.
