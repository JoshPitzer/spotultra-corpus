---
plane: PowerBI
spotultra_id: "238"
operation_id: GoalNotes_(Preview)_DeleteByID
capability: scorecards-goals/goal-notes/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 238 — GoalNotes_(Preview)_DeleteByID

## Spec source

`tools/sources/authoring/scorecards-goals/actions/goal-notes.json` — the operation located by `"x-spotultra-spotultra-id": "238"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/goal-notes.json` (spec record)

"Deletes a goal value check-in note by ID." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})"]["delete"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/goal-notes(preview)/delete-by-id

Interface: `DELETE https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})/notes({noteId})`.
URI parameters, each required and passed in the path: `goalId`, `groupId`, `noteId` and `scorecardId` are uuid strings naming the goal, the workspace, the goal check-in note and the scorecard, and `timestamp` (date string) picks out the goal value by its timestamp.
Response: `204 No Content` — "Empty response".

Note on scope of the action file: the spec file `tools/sources/authoring/scorecards-goals/actions/goal-notes.json` contains exactly three operations — an add (`GoalNotes_(Preview)_Post`), this delete (`GoalNotes_(Preview)_DeleteByID`), and an update by ID (`GoalNotes_(Preview)_PatchByID`). There is no list-notes or get-single-note operation in this action file.
