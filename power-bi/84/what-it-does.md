---
plane: PowerBI
spotultra_id: "84"
operation_id: Dashboards_DeleteDashboard
capability: dashboards/dashboards/delete
method: DELETE
path: /v1.0/myorg/dashboards/{dashboardId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 84 — Dashboards_DeleteDashboard

## Operation

DELETE `/v1.0/myorg/dashboards/{dashboardId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation permanently removes one specific dashboard from the caller's own **My workspace**, identified by its `dashboardId`. It targets exactly one dashboard by ID; it does not accept a name or a filter, and it does not touch dashboards in any other workspace.

To remove a dashboard that lives in a specific team or shared workspace instead, the corresponding in-group delete operation is used.

## What it returns or changes

This is a write operation: it deletes the identified dashboard from My workspace. The only input is the `dashboardId` path parameter. On success, the response is `200 OK` with no body — there is nothing returned to confirm beyond the successful status, and the deletion cannot be undone through the API.

## Who can call it and at what scope

The effect is scoped to a single dashboard in the caller's own My workspace — it is not a tenant-wide operation and does not affect dashboards owned by other users or living in other workspaces. The required delegated scope is `Dashboard.ReadWrite.All`.

## Limitations

None stated.
