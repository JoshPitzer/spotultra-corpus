---
plane: PowerBI
spotultra_id: "220"
operation_id: Scorecards_(Preview)_PatchByID
capability: scorecards-goals/scorecards/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 220 — Scorecards_(Preview)_PatchByID

## Spec source

`tools/sources/authoring/scorecards-goals/actions/scorecards.json` — the operation located by `"x-spotultra-spotultra-id": "220"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/scorecards.json` (spec record)

Updates a scorecard by its ID. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})"]["patch"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/scorecards(preview)/patch-by-id

Interface: `PATCH https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})`.
URI parameters: `groupId` (path, required, string uuid); `scorecardId` (path, required, string uuid).
Request body accepts the `Scorecard` shape: `columnSettings`, `createdTime`, `datasetId`, `description`, `goals`, `groupId`, `id`, `lastModifiedTime`, `name`, `permissions`, `provisioningStatus`, `reportId` — i.e. the scorecard's own descriptive and display properties, not a goal-move or goal-reordering instruction.
Response `200 OK` returns `Scorecard` — the scorecard object after patching.

### https://learn.microsoft.com/en-us/rest/api/power-bi/scorecards(preview)/move-goals

By contrast, Move Goals (the "MoveGoals" operation on the same scorecard) takes a distinct request body — `goalToMove`, `newParent`, `newPrevious`, `newNext`, each a `GoalRankValidationInfo` (`goalId`, `currentParentId`) — used specifically to change a goal's rank and parent within the scorecard's goal hierarchy, and returns `204 No Content` rather than the updated `Scorecard` object. This confirms PatchByID covers general scorecard properties (name, description, permissions, column display settings, and so on), while goal reordering is handled by the separate, narrower Move Goals operation.
