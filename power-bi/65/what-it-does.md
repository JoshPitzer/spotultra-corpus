---
plane: PowerBI
spotultra_id: "65"
operation_id: Apps_GetApps
capability: apps/installed-apps/list-apps
method: GET
path: /v1.0/myorg/apps
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 65 — Apps_GetApps

## Operation

GET `/v1.0/myorg/apps` — PowerBI plane, `api.powerbi.com`.

## What it does

Returns the full list of Power BI apps installed for the calling user. Each entry in the returned collection is a summary of one installed app: its id, display name, description, publisher, and the date and time it was last updated. The call takes no parameters, so it always returns the complete set of apps currently installed for the caller in a single request.

This operation returns only the apps' own summary records — it does not return the dashboards, reports, or tiles contained inside any of the apps. Those require separate operations once an app's id is known.

## What it returns or changes

Returns an OData-wrapped collection (`Apps`) whose `value` array holds `App` objects. Each `App` carries: `id` (the app's GUID), `name`, `description`, `publishedBy` (the app's publisher), and `lastUpdate` (the date-time the app was last updated). This operation accepts no parameters.

## Who can call it and at what scope

Caller-scoped: it returns the apps installed for the signed-in user, not a tenant-wide inventory of every app installed across the organization. It requires the delegated `App.Read.All` scope and is called by a signed-in user identity; the Microsoft documentation states service principal authentication isn't supported for this operation.

## Limitations

Service principal authentication isn't supported, per both the spec and the Microsoft documentation. No rate limit, pagination, or preview/beta flag is stated in either source.
