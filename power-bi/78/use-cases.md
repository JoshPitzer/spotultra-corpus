---
plane: PowerBI
spotultra_id: "78"
operation_id: Capacities_GetWorkload
capability: capacities/workloads/get
method: GET
path: /v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 78 — Capacities_GetWorkload

## 1. Confirming a single workload's state before troubleshooting

A capacity administrator has received a report that Dataflows aren't running as expected on a capacity and wants to quickly check whether the Dataflows workload is enabled and how much memory it's allotted, without pulling the state of every other workload.

## 2. Verifying a workload change took effect

Someone just changed a workload's settings and wants to check that one workload's new state directly, confirming the enabled/disabled flag and memory percentage now match what was intended.

## 3. Checking whether a workload is supported on a capacity's SKU

A person planning to use a specific feature, like Paginated Reports, wants to know in advance whether that workload is available (versus Unsupported) on a given capacity before relying on it.
