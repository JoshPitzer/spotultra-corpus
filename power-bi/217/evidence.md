---
plane: PowerBI
spotultra_id: "217"
operation_id: Scorecards_(Preview)_Post
capability: scorecards-goals/scorecards/create
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards
host: api.powerbi.com
is_write: true
document: evidence
---

# PowerBI 217 — Scorecards_(Preview)_Post

## Spec source

`tools/sources/authoring/scorecards-goals/actions/scorecards.json` — the operation located by `"x-spotultra-spotultra-id": "217"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/scorecards.json` (spec record)

Creates a new scorecard. (`paths["/v1.0/myorg/groups/{groupId}/scorecards"]["post"].summary`)
Required Scope: Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/scorecards(preview)/post

Interface: `POST https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards`.
URI parameter: `groupId`, a required uuid string in the path, identifies the workspace.
Request body (`ScorecardCreateRequest`): `name` (required, string) — the scorecard name; `description` (optional, string) — the scorecard description; `sensitivityLabelId` (optional, string uuid) — the GUID of a sensitivity label; use a null or empty GUID (`00000000-0000-0000-0000-000000000000`) to not select one, and if default labels are enabled/enforced they will be applied to the scorecard and dataset.
Response `200 OK` returns `Scorecard` — the created scorecard properties, including `id`, `name`, `createdTime`, `lastModifiedTime`, `provisioningStatus`, `groupId`, `datasetId`, `reportId`, `description`, `permissions`, `columnSettings`, and `goals`.
