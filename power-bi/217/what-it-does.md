---
plane: PowerBI
spotultra_id: "217"
operation_id: Scorecards_(Preview)_Post
capability: scorecards-goals/scorecards/create
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 217 — Scorecards_(Preview)_Post

## Operation

POST `/v1.0/myorg/groups/{groupId}/scorecards` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation creates a brand-new, empty scorecard in a specific Power BI workspace. A scorecard is a goal-tracking object that later holds one or more goals with their own values, targets, and statuses, but this call only brings the scorecard container itself into existence.

The caller supplies the new scorecard's name (required), an optional description, and an optional sensitivity label id to apply to the scorecard and its associated dataset. If a null or empty GUID is supplied for the sensitivity label, no label is selected — though a tenant with default labels enabled or enforced may still apply one automatically.

## What it returns or changes

This is a write operation: it adds a new scorecard to the target workspace and, per the underlying `Scorecard` model, provisions an associated dataset for it. The response returns the created scorecard's full properties: `id`, `name`, `createdTime`, `lastModifiedTime`, `provisioningStatus` (starting at Initialized and progressing toward Completed, Failed, Deprovisioning, or Deleted), `groupId`, `datasetId`, `reportId`, `description`, `permissions`, `columnSettings`, and `goals` (empty on creation). The answer usually says `Initialized` and has no `datasetId` or `reportId` yet: the scorecard's dataset and report are provisioned after the answer, and readiness is read from `provisioningStatus` through the scorecard get by the returned `id` (power-bi/219) until it says `Completed` or `Failed`.

## Who can call it and at what scope

The new scorecard is created in a specific named workspace (group) identified by `groupId` in the path — not in the caller's personal "My Workspace" and not tenant-wide. The caller needs the delegated scope Dataset.ReadWrite.All.

## Limitations

None stated beyond the required scope. This is a Preview operation, as indicated by "(Preview)" in its name.
