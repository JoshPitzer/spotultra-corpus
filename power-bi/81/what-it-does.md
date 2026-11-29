---
plane: PowerBI
spotultra_id: "81"
operation_id: Capacities_GetRefreshableForCapacity
capability: capacities/refreshables/get
method: GET
path: /v1.0/myorg/capacities/{capacityId}/refreshables/{refreshableId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 81 — Capacities_GetRefreshableForCapacity

## Operation

GET `/v1.0/myorg/capacities/{capacityId}/refreshables/{refreshableId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns one specific Power BI refreshable, identified by its id, within one specific capacity that the calling user has access to. A refreshable is a dataset refreshed at least once, or carrying a valid refresh schedule; Power BI retains up to seven days of refresh history per dataset, capped at sixty refreshes.

The response reports that single dataset's refresh volume and reliability (refreshCount, refreshFailures, averageDuration, medianDuration, refreshesPerDay), its most recent refresh's type, timing, and status, and — if one exists — its refresh schedule (days, times, timezone, notification option).

`capacityId` and `refreshableId` are both required path parameters that together identify the item. `$expand` is optional and inlines the associated `capacity` and `group` (workspace) objects into the response.

## What it returns or changes

A `Refreshables` response containing the single matching `Refreshable` item: id, name, kind, refresh window, refresh statistics, lastRefresh, refreshSchedule, configuredBy, and — when `$expand` is used — capacity and group. This is a read-only operation; it changes no tenant state.

## Who can call it and at what scope

This is a standard (non-administrator) operation requiring the Capacity.Read.All or Capacity.ReadWrite.All delegated scope. The lookup is caller-scoped: the calling user must have access to the named capacity, and the operation returns only the one refreshable identified within it, not the tenant at large.

## Limitations

None stated.
