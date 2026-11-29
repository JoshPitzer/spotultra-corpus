---
plane: PowerBI
spotultra_id: "243"
operation_id: Scorecards_(Preview)_GetScorecardByReportId
capability: scorecards-goals/scorecards/get-by-report-id
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards/GetScorecardByReportId(reportId={reportId})
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 243 — Scorecards_(Preview)_GetScorecardByReportId

## Operation

GET `/v1.0/myorg/groups/{groupId}/scorecards/GetScorecardByReportId(reportId={reportId})` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation reads the one scorecard associated with a specific internal Power BI report, identified by that report's id, within a specific workspace. Every scorecard has an internal report backing it (`reportId` on the `Scorecard` object); this operation performs the reverse lookup — starting from a known report id and returning the scorecard built on it — rather than requiring the scorecard's own id.

The caller can use the optional `$expand` query parameter to inline related data directly in the response, supporting `goals`, `goalValues`, and `aggregations` — and can nest expansions, for example expanding a scorecard's `goals` and, within each goal, its `goalValues` and `aggregations` together.

## What it returns or changes

The response is a single `Scorecard` object: `id`, `name`, `createdTime`, `lastModifiedTime`, `provisioningStatus`, `groupId`, `datasetId`, `reportId`, `description`, `permissions`, and `columnSettings`, plus (when expanded) its `goals` and their nested `goalValues` and `aggregations`. This is a read-only call: it changes no tenant state and takes no request body.

## Who can call it and at what scope

Results are scoped to one specific workspace (group) identified by `groupId` in the path, narrowed to whichever single scorecard is linked to the given `reportId` — not a workspace-wide listing and not tenant-wide. The caller needs the delegated scope Dataset.Read.All or Dataset.ReadWrite.All.

## Limitations

The `$expand` parameter on this operation supports `goals`, `goalValues`, and `aggregations` — it does not list `notes` as a supported expandable type. No rate limit is stated for this operation. This is a Preview operation, as indicated by "(Preview)" in its name.
