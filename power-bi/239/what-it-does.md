---
plane: PowerBI
spotultra_id: "239"
operation_id: GoalNotes_(Preview)_PatchByID
capability: scorecards-goals/goal-notes/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 239 — GoalNotes_(Preview)_PatchByID

## Operation

PATCH `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation updates the text of one specific note, identified by `noteId`, on a value check-in identified by its UTC day `timestamp`, on a goal identified by `goalId` on a scorecard identified by `scorecardId` within a Power BI group (workspace) identified by `groupId`. The caller supplies new note text in the request body, and the service replaces the existing note's content with it — it does not create a new note or affect any other note on the same check-in.

The only field the caller supplies is the note's `body` — its replacement plain text content.

## What it returns or changes

On success, this call changes the text of the targeted note and returns the resulting `GoalNote` object with `id`, `valueTimestamp`, `goalId`, `scorecardId`, `createdTime`, `lastModifiedTime`, and both the updated `body` and `content` reflecting the change.

## Who can call it and at what scope

The effect is scoped to a single note on a single check-in, goal, scorecard, and group (workspace) — not the whole check-in, and not tenant-wide. The caller needs the delegated scope `Dataset.ReadWrite.All`.

## Limitations

This is a Preview operation, per its `(Preview)` designation in the operation ID. No rate limit or additional restriction is stated in the spec or documentation for this operation.
