---
plane: PowerBI
spotultra_id: "226"
operation_id: Goals_(Preview)_PatchByID
capability: scorecards-goals/goals/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 226 — Goals_(Preview)_PatchByID

## Operation

PATCH `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation updates one specific goal, identified by `goalId`, on a scorecard identified by `scorecardId` within a Power BI group (workspace) identified by `groupId`. The caller supplies the goal's properties in the request body, and the service applies those changes to the existing goal record — it does not create a new goal or affect any other goal on the scorecard.

The request body accepts the same set of fields that appear on a goal — for example its `name`, `description`, `startDate`, `completionDate`, `parentId`, `valuesFormatString`, `datesFormatString`, and `statusRules` — letting the caller change the goal's descriptive and structural properties directly, as opposed to changing only its connected current or target value.

## What it returns or changes

On success, this call changes the properties of the targeted goal on the scorecard and returns the resulting `Goal` object with `id`, `name`, `scorecardId`, `createdTime`, `lastModifiedTime`, `startDate`, `completionDate`, `parentId`, `notesCount`, `valuesFormatString`, `datesFormatString`, `description`, `hasStatusRules`, `statusRules`, `permissions`, `level`, and `rank` reflecting the update.

## Who can call it and at what scope

The effect is scoped to a single goal on a single scorecard within a single group (workspace) — not the whole scorecard, and not tenant-wide. The caller needs the delegated scope `Dataset.ReadWrite.All`.

## Limitations

This is a Preview operation, per its `(Preview)` designation in the operation ID. No rate limit or additional restriction is stated in the spec or documentation for this operation.
