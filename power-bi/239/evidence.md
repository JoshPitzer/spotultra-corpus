---
plane: PowerBI
spotultra_id: "239"
operation_id: GoalNotes_(Preview)_PatchByID
capability: scorecards-goals/goal-notes/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 239 — GoalNotes_(Preview)_PatchByID

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goal-notes.json` — the operation located by `"x-spotultra-spotultra-id": "239"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goal-notes.json` (spec record)

"Updates a goal value check-in note by ID." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})"]["patch"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})"]["patch"].description`)
Request Body (`GoalNoteRequest`): `body` (required, string) — "The note text" (`definitions["GoalNoteRequest"].properties.body.description`).
Response `200 OK`: `GoalNote` — "The updated goal value check-in note." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})"]["patch"].responses["200"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/goal-notes(preview)/patch-by-id

Interface: `PATCH https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})`.
URI parameters, each required and passed in the path: `goalId`, `groupId`, `noteId` and `scorecardId` are uuid strings naming the goal, the workspace, the goal check-in note and the scorecard, and `timestamp` (date string) picks out the goal value by its timestamp.

Note on scope of the action file: the spec file `tools/sources/authoring/scorecards-goals/actions/goal-notes.json` contains exactly three operations — an add (`GoalNotes_(Preview)_Post`), a delete by ID (`GoalNotes_(Preview)_DeleteByID`), and this update (`GoalNotes_(Preview)_PatchByID`). There is no list-notes or get-single-note operation in this action file.
