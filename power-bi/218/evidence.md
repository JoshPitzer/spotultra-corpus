---
plane: PowerBI
spotultra_id: "218"
operation_id: Scorecards_(Preview)_DeleteByID
capability: scorecards-goals/scorecards/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 218 — Scorecards_(Preview)_DeleteByID

## Spec source

`tools/sources/authoring/scorecards-goals/actions/scorecards.json` — the operation located by `"x-spotultra-spotultra-id": "218"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/scorecards.json` (spec record)

Deletes a scorecard by its ID. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})"]["delete"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})"]["delete"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/scorecards(preview)/delete-by-id

Interface: `DELETE https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})`.
URI parameters: `groupId` and `scorecardId` are both required uuid strings in the path, naming the workspace and the scorecard respectively.
Response: `204 No Content` — empty response.
