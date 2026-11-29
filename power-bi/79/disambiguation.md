---
plane: PowerBI
spotultra_id: "79"
operation_id: Capacities_PatchWorkload
capability: capacities/workloads/patch
method: PATCH
path: /v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 79 — Capacities_PatchWorkload

## Commonly confused with

### PowerBI 77 — Capacities_GetWorkloads

This id changes a workload's enabled/disabled state and memory percentage; sibling 77 only reads and lists the state of every workload on the capacity, changing nothing.

Choose PowerBI 77 when: you only want to see the current state of all workloads on the capacity.
Choose this operation when: you need to enable, disable, or change the memory allocation of a specific workload.

### PowerBI 78 — Capacities_GetWorkload

This id changes a single workload's enabled/disabled state and memory percentage; sibling 78 only reads that one workload's current state, changing nothing.

Choose PowerBI 78 when: you only want to check a specific workload's current state without changing it.
Choose this operation when: you need to enable, disable, or change the memory allocation of that workload.
