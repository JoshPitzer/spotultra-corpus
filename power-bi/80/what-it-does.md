---
plane: PowerBI
spotultra_id: "80"
operation_id: Capacities_GetRefreshablesForCapacity
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/capacities/{capacityId}/refreshables
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 80 — Capacities_GetRefreshablesForCapacity

## Operation

GET `/v1.0/myorg/capacities/{capacityId}/refreshables` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of Power BI refreshables for one specific capacity, identified by its id, that the calling user has access to. A refreshable is a dataset refreshed at least once, or carrying a valid refresh schedule; Power BI retains up to seven days of refresh history per dataset, capped at sixty refreshes.

Each refreshable reports refresh volume and reliability: refreshCount, refreshFailures, averageDuration, medianDuration, and refreshesPerDay, the most recent refresh's type, timing, and status, and — where configured — the refresh schedule's days, times, timezone, and notification option.

`capacityId` is a required path parameter naming the capacity to inspect. `$top` is required and caps page size; `$skip` pages past the first 1000; `$filter` narrows results with an OData condition; `$expand` inlines the `capacity` and `group` (workspace) objects on each row.

## What it returns or changes

A `Refreshables` object with a `value` array of `Refreshable` items scoped to the given capacity. This is a read-only operation; it changes no tenant state.

## Who can call it and at what scope

This is a standard (non-administrator) operation requiring the Capacity.Read.All or Capacity.ReadWrite.All delegated scope. Results are caller-scoped to the named capacity: the calling user must have access to that specific capacity, and results reflect only that one capacity, not the whole tenant.

## Limitations

None stated.
