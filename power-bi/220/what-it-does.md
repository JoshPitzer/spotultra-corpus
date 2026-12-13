---
plane: PowerBI
spotultra_id: "220"
operation_id: Scorecards_(Preview)_PatchByID
capability: scorecards-goals/scorecards/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 220 — Scorecards_(Preview)_PatchByID

## Operation

PATCH `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation updates the properties of one specific, already-existing scorecard, identified by its id, in a specific Power BI workspace. The request body carries the scorecard-shaped fields to change — for example its `name`, `description`, `permissions`, or `columnSettings` (the display settings for the scorecard's Name, Owner, Status, Value, Progress, DueDate, and Notes columns).

This operation is for changing the scorecard's own descriptive and display properties. It is distinct from moving or reordering the goals that live inside the scorecard, which is handled by a separate, dedicated operation on the same scorecard.

## What it returns or changes

This is a write operation: it modifies the identified scorecard's properties in the target workspace. The response returns the full `Scorecard` object after patching: `id`, `name`, `createdTime`, `lastModifiedTime`, `provisioningStatus`, `groupId`, `datasetId`, `reportId`, `description`, `permissions`, `columnSettings`, and `goals`. A patch provisions nothing: `provisioningStatus` is the state the scorecard's creation left it in, so a patch sent right after a create can answer `Initialized` while that creation finishes.

## Who can call it and at what scope

The update is scoped to one specific scorecard, identified by `scorecardId`, inside one specific named workspace (group) identified by `groupId` in the path — not a bulk update and not tenant-wide. The caller needs the delegated scope Dataset.ReadWrite.All.

## Limitations

None stated beyond the required scope. This is a Preview operation, as indicated by "(Preview)" in its name.
