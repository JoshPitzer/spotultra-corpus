---
plane: PowerBI
spotultra_id: "78"
operation_id: Capacities_GetWorkload
capability: capacities/workloads/get
method: GET
path: /v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 78 — Capacities_GetWorkload

## Use this when

- You already know the name of a specific workload and want just that workload's current state.
- You want to confirm whether a particular workload, such as Dataflows, is enabled or disabled on a capacity.
- You need to check the memory percentage allotted to one specific workload without pulling the whole list.
- You're verifying a workload's state right after expecting it to change, and only care about that one workload.
- You want to confirm whether a specific workload is unsupported on the capacity's current SKU.
