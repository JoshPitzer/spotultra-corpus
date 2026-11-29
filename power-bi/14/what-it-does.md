---
plane: PowerBI
spotultra_id: "14"
operation_id: Admin_GetRefreshablesForCapacity
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/admin/capacities/{capacityId}/refreshables
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 14 — Admin_GetRefreshablesForCapacity

## Operation

GET `/v1.0/myorg/admin/capacities/{capacityId}/refreshables` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the list of Power BI refreshables — datasets refreshed at least once, or carrying a valid refresh schedule — for one specific capacity identified by its id, evaluated under Fabric-administrator scope rather than the caller's own capacity membership. Power BI retains up to seven days of refresh history per dataset, capped at sixty refreshes, and that history is what's surfaced.

Each returned refreshable includes refresh volume and reliability metrics (refreshCount, refreshFailures, averageDuration, medianDuration, refreshesPerDay), the most recent refresh's type, timing, and status, and — if configured — the refresh schedule's days, times, timezone, and notification option.

`capacityId` is a required path parameter identifying which capacity to inspect. `$top` is required and caps page size; `$skip` pages past the first 1000; `$filter` narrows results with an OData condition; `$expand` inlines the `capacity` and `group` (workspace) objects on each row.

## What it returns or changes

A `Refreshables` object with a `value` array of `Refreshable` items, scoped to the given capacity. This is a read-only operation; it changes no tenant state.

## Who can call it and at what scope

This is a Fabric-administrator operation: the caller must be a Fabric administrator, or authenticate as a service principal. Delegated calls need the Tenant.Read.All or Tenant.ReadWrite.All scope; that scope requirement does not apply to service-principal authentication, and a service principal must not carry admin-consent-required Power BI permissions. Results are scoped to one capacity — the one named by `capacityId` — but reached under tenant-wide administrator rights rather than the caller's own standard capacity access, so a Fabric administrator can inspect a capacity they aren't personally a member of.

## Limitations

Maximum 200 requests per hour.
