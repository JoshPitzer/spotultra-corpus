---
plane: PowerBI
spotultra_id: "12"
operation_id: Admin_GetRefreshables
capability: capacities/refreshables/list
method: GET
path: /v1.0/myorg/admin/capacities/refreshables
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 12 — Admin_GetRefreshables

## Operation

GET `/v1.0/myorg/admin/capacities/refreshables` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation returns the organization-wide list of Power BI refreshables — datasets that have been refreshed at least once, or that carry a valid refresh schedule — spanning every capacity in the tenant. Power BI retains up to seven days of refresh history per dataset, capped at sixty refreshes, and that retained history is what this endpoint surfaces.

Each returned refreshable reports refresh volume and reliability: how many refreshes occurred within the retained window, how many failed, the average and median refresh duration, and how many refreshes happen per day. It also includes the most recent refresh's type, timing, and status, and — where one is configured — the refresh schedule's days, times, timezone, and failure-notification setting.

`$top` is a required parameter that caps how many refreshables come back in one call; `$skip` pages beyond the first 1000. `$filter` narrows the result set with an OData condition, for example an average duration above a threshold. `$expand` can inline the associated `capacity` and `group` (workspace) objects for each refreshable, adding capacity details and workspace id/name to the row without a follow-up call.

## What it returns or changes

A `Refreshables` object containing a `value` array of `Refreshable` items: id, name, kind, refresh window start/end, refreshCount, refreshFailures, averageDuration, medianDuration, refreshesPerDay, lastRefresh, refreshSchedule, configuredBy, and — when `$expand` is used — capacity and group. This is a read-only operation; it changes no tenant state.

## Who can call it and at what scope

This is a Fabric-administrator operation: the caller must be a Fabric administrator, or authenticate as a service principal. Delegated calls need the Tenant.Read.All or Tenant.ReadWrite.All scope; that scope requirement does not apply to service-principal authentication, and a service principal must not carry admin-consent-required Power BI permissions. The results are tenant-wide: they cover refreshables across every capacity in the organization, not just capacities the caller personally owns or has been granted standard access to.

## Limitations

Maximum 200 requests per hour.
