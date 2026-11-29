---
plane: PowerBI
spotultra_id: "219"
operation_id: Scorecards_(Preview)_GetByID
capability: scorecards-goals/scorecards/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})
host: api.powerbi.com
is_write: false
document: evidence
---

# PowerBI 219 — Scorecards_(Preview)_GetByID

## Spec source

`tools/sources/authoring/scorecards-goals/actions/scorecards.json` — the operation located by `"x-spotultra-spotultra-id": "219"` on the PowerBI plane.

## Documentation sources

### `tools/sources/authoring/scorecards-goals/actions/scorecards.json` (spec record)

Returns a scorecard with ID. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})"]["get"].summary`)
Required Scope: Dataset.Read.All or Dataset.ReadWrite.All. (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})"]["get"].description`)
`$expand` (query, optional, string): "Accepts a comma-separated list of data types, which will be expanded inline in the response. Supports `goals`, `goalValues`, `aggregations`, and `notes`." (`paths["/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})"]["get"].parameters[2].description`)

### https://learn.microsoft.com/en-us/rest/api/power-bi/scorecards(preview)/get-by-id

Interface: `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})`, with optional parameters `GET https://api.powerbi.com/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})?$expand={$expand}`.
URI parameters: `groupId` and `scorecardId` are required uuid strings in the path, and `$expand` is an optional query string whose description is quoted in the spec record above.
Response `200 OK` returns `Scorecard` — the scorecard object, with `id`, `name`, `createdTime`, `lastModifiedTime`, `provisioningStatus`, `groupId`, `datasetId`, `reportId`, `description`, `permissions`, `columnSettings`, and (when expanded) `goals` (each with its own `aggregations`, `goalValues`, and `statusRules`).

## Service behaviour — `$expand` combinations

The service accepts a single top-level value and refuses the flat combination:

- `$expand=goals` returns HTTP 200 with a single scorecard object.
- `$expand=goals,goalValues,notes` returns HTTP 400, message `The OData request is invalid.`

The spec description of `$expand`, quoted in the spec record above, lists `goals`, `goalValues`,
`aggregations` and `notes` as values a comma-separated `$expand` can name. That description stands
above exactly as the spec states it. The refusal is the service's behaviour and is **not**
presented as something Microsoft published.

The spec's `Scorecard` and `Goal` definitions place `aggregations`, `goalValues` and `statusRules`
inside each entry of `goals` rather than beside `goals` on the scorecard, so a flat comma join
naming them cannot address them. No nested OData syntax is asserted here.

The refusal is stated for this operation only. The same flat comma-join phrasing appears on
`power-bi/222`, `232`, `235` and `243`; nothing above is a claim about those operations.
