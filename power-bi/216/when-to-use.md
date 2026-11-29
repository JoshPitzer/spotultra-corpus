---
plane: PowerBI
spotultra_id: "216"
operation_id: Scorecards_(Preview)_Get
capability: scorecards-goals/scorecards/list
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 216 — Scorecards_(Preview)_Get

## Use this when

- You want to see every scorecard that currently exists in a specific Power BI workspace.
- You need each scorecard's basic details — name, creation and last-modified times, provisioning status, associated dataset and report, and your permission level — without opening any one of them individually.
- You're building an overview or picker of the scorecards available in a workspace before drilling into one.
- You want to confirm a scorecard finished provisioning (its `provisioningStatus` reached `Completed`) by checking it appears correctly in the workspace's list.
- You need to check how many scorecards a workspace has, optionally capped to the first n results with `$top`.
- You want a workspace-wide inventory of scorecards to decide which one to open, update, or delete next.
