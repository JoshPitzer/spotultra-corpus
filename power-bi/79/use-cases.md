---
plane: PowerBI
spotultra_id: "79"
operation_id: Capacities_PatchWorkload
capability: capacities/workloads/patch
method: PATCH
path: /v1.0/myorg/capacities/{capacityId}/Workloads/{workloadName}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 79 — Capacities_PatchWorkload

## 1. Enabling a workload for a new project

A capacity administrator is onboarding a team that needs Dataflows on their capacity. The workload is currently disabled, so the administrator enables it and sets the percentage of maximum memory it can consume.

## 2. Freeing up capacity memory by disabling an unused workload

An administrator notices a workload isn't being used on a capacity and wants to disable it so its memory allowance is no longer reserved, making room for other workloads.

## 3. Rebalancing memory across active workloads

An administrator reviewing capacity performance decides one workload needs a larger share of memory and another needs less. They use this operation to update each workload's memory percentage to reflect the new balance.
