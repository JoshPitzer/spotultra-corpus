---
plane: PowerBI
spotultra_id: "77"
operation_id: Capacities_GetWorkloads
capability: capacities/workloads/list
method: GET
path: /v1.0/myorg/capacities/{capacityId}/Workloads
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 77 — Capacities_GetWorkloads

## 1. Reviewing a capacity's workload configuration before a change

A capacity administrator is planning to reallocate memory on a capacity and wants to see every workload's current enabled/disabled state and memory percentage before deciding what to adjust. Listing all workloads in one call gives a complete picture without checking each workload individually.

## 2. Auditing which features are active on a capacity

Someone responsible for capacity governance wants to confirm which workloads, such as Dataflows or Paginated Reports, are currently enabled on a capacity and which are unsupported by its SKU. This operation returns that full inventory in a single request.

## 3. Building a capacity workload status report

A person is compiling a status report across capacities and needs, for each one, the list of workloads with their state and memory allocation. Calling this operation per capacity supplies the data needed for the report.
