---
plane: PowerBI
spotultra_id: "15"
operation_id: Admin_GetRefreshableForCapacity
capability: capacities/refreshables/get
method: GET
path: /v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 15 — Admin_GetRefreshableForCapacity

## Operation

GET `/v1.0/myorg/admin/capacities/{capacityId}/refreshables/{refreshableId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns one specific Power BI refreshable — identified by its id within a specific capacity — under Fabric-administrator scope. A refreshable is a dataset that has been refreshed at least once, or that carries a valid refresh schedule; Power BI retains up to seven days of refresh history per dataset, capped at sixty refreshes.

The response reports that single dataset's refresh volume and reliability (refreshCount, refreshFailures, averageDuration, medianDuration, refreshesPerDay), its most recent refresh's type, timing, and status, and — if one exists — its refresh schedule (days, times, timezone, notification option).

`capacityId` and `refreshableId` are both required path parameters that together identify exactly which item to return. `$expand` is optional and inlines the associated `capacity` and `group` (workspace) objects into the response.

## What it returns or changes

A `Refreshables` response containing the single matching `Refreshable` item: id, name, kind, refresh window, refresh statistics, lastRefresh, refreshSchedule, configuredBy, and — when `$expand` is used — capacity and group. This is a read-only operation; it changes no tenant state.

## Who can call it and at what scope

This is a Fabric-administrator operation: the caller must be a Fabric administrator, or authenticate as a service principal. Delegated calls need the Tenant.Read.All or Tenant.ReadWrite.All scope; that scope requirement does not apply to service-principal authentication, and a service principal must not carry admin-consent-required Power BI permissions. The lookup is scoped to one capacity and one refreshable within it, reached under tenant-wide administrator rights rather than the caller's own standard capacity membership.

## Limitations

Maximum 200 requests per hour.
