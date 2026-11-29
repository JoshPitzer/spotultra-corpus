---
plane: PowerBI
spotultra_id: "218"
operation_id: Scorecards_(Preview)_DeleteByID
capability: scorecards-goals/scorecards/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 218 — Scorecards_(Preview)_DeleteByID

## Operation

DELETE `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation permanently deletes one specific scorecard, identified by its id, from a specific Power BI workspace. It targets exactly the one scorecard named in the path — it does not accept a filter, a batch of ids, or any other selection mechanism.

Because a scorecard is a container for goals, deleting it removes that container and its association with the workspace; the operation does not offer a way to delete only some of a scorecard's goals while keeping the scorecard itself (that is a different, goal-level concern).

## What it returns or changes

This is a write operation: it permanently removes the identified scorecard from the workspace. On success, it returns `204 No Content` with an empty response body — there is no confirmation payload describing what was deleted.

## Who can call it and at what scope

The deletion is scoped to one scorecard, identified by `scorecardId`, inside one specific named workspace (group) identified by `groupId` in the path — not a bulk delete and not tenant-wide. The caller needs the delegated scope Dataset.ReadWrite.All.

## Limitations

None stated beyond the required scope. This is a Preview operation, as indicated by "(Preview)" in its name. The deletion is irreversible through this API.
