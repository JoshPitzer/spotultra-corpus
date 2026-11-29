---
plane: PowerBI
spotultra_id: "66"
operation_id: Apps_GetApp
capability: apps/installed-apps/get-app
method: GET
path: /v1.0/myorg/apps/{appId}
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 66 — Apps_GetApp

## Operation

GET `/v1.0/myorg/apps/{appId}` — PowerBI plane, `api.powerbi.com`.

## What it does

Returns the metadata for one specific Power BI app that is installed for the calling user, identified by its app id. It's a single-item lookup rather than a list: the caller supplies the app's GUID as a path parameter and receives back that one app's own record. It does not return any of the app's contents — no dashboards, reports, or tiles — only the app's own summary information.

## What it returns or changes

Returns a single `App` object with: `id`, `name`, `description`, `publishedBy`, and `lastUpdate`. The only input is the required path parameter `appId` (string, uuid) — the id of the app to look up.

## Who can call it and at what scope

Caller-scoped: it returns the app only if it is installed for the calling user, not any app installed elsewhere in the tenant. It requires the delegated `App.Read.All` scope and is called by a signed-in user identity; the Microsoft documentation states service principal authentication isn't supported.

## Limitations

Service principal authentication isn't supported, per both the spec and the Microsoft documentation. No rate limit, pagination, or preview/beta flag is stated in either source.
