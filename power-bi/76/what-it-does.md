---
plane: PowerBI
spotultra_id: "76"
operation_id: Capacities_GetRefreshables
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/capacities/refreshables
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 76 — Capacities_GetRefreshables

## Operation

GET `/v1.0/myorg/capacities/refreshables` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of Power BI refreshables — datasets refreshed at least once, or carrying a valid refresh schedule — across every capacity the calling user has access to. Power BI retains up to seven days of refresh history per dataset, capped at sixty refreshes, and that retained history is what's returned.

Each refreshable reports refresh volume and reliability: refreshCount, refreshFailures, averageDuration, medianDuration, and refreshesPerDay, the most recent refresh's type, timing, and status, and — where configured — the refresh schedule's days, times, timezone, and notification option.

`$top` is required and caps how many refreshables come back per call; `$skip` pages past the first 1000; `$filter` narrows the result set with an OData condition; `$expand` inlines the `capacity` and `group` (workspace) objects for each row.

## What it returns or changes

A `Refreshables` object with a `value` array of `Refreshable` items, spanning every capacity the caller has access to. This is a read-only operation; it changes no tenant state.

## Who can call it and at what scope

This is a standard (non-administrator) operation requiring the Capacity.Read.All or Capacity.ReadWrite.All delegated scope. Results are caller-scoped: they cover only the capacities the calling user personally has access to, not every capacity in the tenant — unlike the Fabric-administrator version of this same list, which is tenant-wide regardless of the caller's personal capacity access.

## Limitations

None stated.
