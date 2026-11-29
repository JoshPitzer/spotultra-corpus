---
plane: PowerBI
spotultra_id: "80"
operation_id: Capacities_GetRefreshablesForCapacity
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/capacities/{capacityId}/refreshables
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 80 — Capacities_GetRefreshablesForCapacity

## 1. Checking refresh health for one capacity you manage

You have standard access to a specific capacity and want to see every dataset refresh in it without pulling data from your other capacities. Supplying that capacity's id to this operation returns its full refreshables list.

## 2. Troubleshooting a capacity-specific refresh complaint

A team reports refresh problems limited to one capacity you belong to. This operation, scoped to that capacity id, returns refresh counts, failures, and durations to help diagnose the issue.

## 3. Per-capacity refresh reporting

You maintain a refresh report broken down capacity by capacity for capacities you have standard access to. Calling this operation once per capacity id keeps each report section scoped to a single capacity.
