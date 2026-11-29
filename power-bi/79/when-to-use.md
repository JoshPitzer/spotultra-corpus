---
plane: PowerBI
spotultra_id: "79"
operation_id: Capacities_PatchWorkload
capability: capacities/workloads/patch
method: PATCH
path: /v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 79 — Capacities_PatchWorkload

## Use this when

- You want to turn on a workload, such as Dataflows, on a capacity.
- You want to turn off a workload that's currently enabled on a capacity.
- You need to change how much of the capacity's maximum memory an enabled workload is allowed to use.
- You're reallocating a capacity's memory budget across its workloads and need to set a new memory percentage for one of them.
- You're provisioning a capacity for a new use case and need to enable the workload it depends on.
