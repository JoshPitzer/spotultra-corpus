---
plane: PowerBI
spotultra_id: "78"
operation_id: Capacities_GetWorkload
capability: capacities/workloads/get
method: GET
path: /v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 78 — Capacities_GetWorkload

## Commonly confused with

### PowerBI 77 — Capacities_GetWorkloads

This id retrieves the state of a single named workload; sibling 77 lists every workload on the capacity in one call.

Choose PowerBI 77 when: you want the full inventory of workloads on the capacity, not just one.
Choose this operation when: you already know the workload's name and only need that one workload's state.

### PowerBI 79 — Capacities_PatchWorkload

This id only reads a workload's state and changes nothing; sibling 79 updates that workload's enabled/disabled state and memory percentage.

Choose PowerBI 79 when: you need to enable, disable, or change the memory allocation of the workload.
Choose this operation when: you only need to see the workload's current state, not change it.
