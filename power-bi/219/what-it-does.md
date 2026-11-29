---
plane: PowerBI
spotultra_id: "219"
operation_id: Scorecards_(Preview)_GetByID
capability: scorecards-goals/scorecards/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})
host: api.powerbi.com
is_write: false
document: what-it-does
---

# PowerBI 219 — Scorecards_(Preview)_GetByID

## Operation

GET `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation retrieves the details of exactly one scorecard, identified by its own id, from a specific Power BI workspace. Unlike listing all scorecards in a workspace, this call is a targeted lookup against a scorecard whose id the caller already knows.

By default the response contains the scorecard's own top-level properties. The caller can use the optional `$expand` query parameter to inline additional related data directly in the response — a comma-separated list drawn from `goals`, `goalValues`, `aggregations`, and `notes` — rather than needing to look up that goal-level detail separately.

## What it returns or changes

The response is a single `Scorecard` object: `id`, `name`, `createdTime`, `lastModifiedTime`, `provisioningStatus`, `groupId`, `datasetId`, `reportId`, `description`, `permissions`, and `columnSettings`. When `$expand` includes `goals`, the response also nests the scorecard's `Goal` array, and each goal can further nest its `goalValues`, `aggregations`, and (via `goalValues`) their `notes`. This is a read-only call: it changes no tenant state and takes no request body.

## Who can call it and at what scope

Results are scoped to one specific scorecard, identified by `scorecardId`, inside one specific named workspace (group) identified by `groupId` in the path — not a workspace-wide listing and not tenant-wide. The caller needs the delegated scope Dataset.Read.All or Dataset.ReadWrite.All.

## Limitations

The `$expand` parameter only supports `goals`, `goalValues`, `aggregations`, and `notes` as expandable data types. No rate limit is stated for this operation. This is a Preview operation, as indicated by "(Preview)" in its name.
