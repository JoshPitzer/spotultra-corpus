---
plane: PowerBI
spotultra_id: "237"
operation_id: GoalNotes_(Preview)_Post
capability: scorecards-goals/goal-notes/add
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 237 — GoalNotes_(Preview)_Post

## Operation

POST `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation adds a new note to one specific value check-in, identified by its UTC day `timestamp`, on a goal identified by `goalId` on a scorecard identified by `scorecardId` within a Power BI group (workspace) identified by `groupId`. Notes are attached to a particular dated check-in, not to the goal in general, so this call requires that a check-in for the given date already exists.

The only field the caller supplies is the note's `body` — its plain text content. There is no separate operation in this action group to list or read back an individual note directly; a note's content is subsequently seen by expanding notes on the goal value check-in it belongs to.

## What it returns or changes

On success, this call adds a new note to the specified check-in and returns the created `GoalNote` object, including its server-assigned `id`, the `valueTimestamp` of the check-in it belongs to, its `goalId` and `scorecardId`, `createdTime`, `lastModifiedTime`, and both `body` (the plain text supplied) and `content` (the note stored in its internal special format).

## Who can call it and at what scope

The effect is scoped to a single check-in on a single goal within a single scorecard and group (workspace) — not the whole goal, and not tenant-wide. The caller needs the delegated scope `Dataset.ReadWrite.All`.

## Limitations

This is a Preview operation, per its `(Preview)` designation in the operation ID. This action file provides no dedicated operation to list or fetch a single note directly; notes are read back only by expanding them on the goal value check-in. No rate limit or additional restriction is stated in the spec or documentation for this operation.
