---
plane: PowerBI
spotultra_id: "237"
operation_id: GoalNotes_(Preview)_Post
capability: scorecards-goals/goal-notes/add
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 237 — GoalNotes_(Preview)_Post

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goal-notes.json` — the operation located by `"x-spotultra-spotultra-id": "237"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goal-notes.json` (spec record)

"Adds a new note to a goal value check-in." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes"]["post"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes"]["post"].description`)
Request Body (`GoalNoteRequest`): `body` (required, string) — "The note text" (`definitions["GoalNoteRequest"].properties.body.description`).
Response `200 OK`: `GoalNote` — "The created goal check-in note." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes"]["post"].responses["200"].description`) `GoalNote` fields: `id`, `valueTimestamp` ("The UTC timestamp of the goal value check-in that this note belongs to." (`definitions["GoalNote"].properties.valueTimestamp.description`)), `goalId`, `scorecardId`, `lastModifiedTime`, `content` ("The content of this note in special format" (`definitions["GoalNote"].properties.content.description`)), `createdTime`, `body` ("The note text" (`definitions["GoalNoteRequest"].properties.body.description`)).

### https://learn.microsoft.com/en-us/rest/api/power-bi/goal-notes(preview)/post

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes`.
URI parameters, each required and passed in the path: `goalId`, `groupId` and `scorecardId` are uuid strings naming the goal, the workspace and the scorecard, and `timestamp` (date string) picks out the goal value by its timestamp.

Note on scope of the action file: the spec file `tools/sources/authoring/scorecards-goals/actions/goal-notes.json` contains exactly three operations — this add (`GoalNotes_(Preview)_Post`), a delete by ID (`GoalNotes_(Preview)_DeleteByID`), and an update by ID (`GoalNotes_(Preview)_PatchByID`). There is no list-notes or get-single-note operation in this action file; notes are read only by expanding them inline via `$expand=notes` on the `GoalValues` Get/GetByID operations (see PowerBI 232 and 235), not through a dedicated GoalNotes read call.
