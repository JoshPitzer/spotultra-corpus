---
plane: PowerBI
spotultra_id: "274"
operation_id: Reports_DeleteReport
capability: reports/reports/delete
method: DELETE
path: /v1.0/myorg/reports/{reportId}
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 274 — Reports_DeleteReport

## Operation

DELETE `/v1.0/myorg/reports/{reportId}` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation deletes one specific report from the caller's own My Workspace, identified only by its `reportId` — there is no workspace or group identifier in the path, because the target is always the calling user's personal My Workspace. Like the group-scoped classic delete, it exposes no `hardDelete` parameter or soft-delete option; it performs a single, unconditional delete.

## What it returns or changes

This is a write operation. On success it changes tenant state by removing the specified report from the caller's My Workspace. The response on success is 200 OK with no body.

## Who can call it and at what scope

The effect is scoped to the caller's own My Workspace and to the single report identified by `reportId` within it; reports in other users' workspaces or in named groups are not reachable through this operation. The required scope is `Report.ReadWrite.All`. Unlike its group-scoped counterpart, the documentation for this operation does not carry a separate note about being callable by a service principal profile.

## Limitations

None stated. There is no documented rate limit, and no soft-delete/hard-delete choice — deletion is unconditional.
