---
plane: PowerBI
spotultra_id: "217"
operation_id: Scorecards_(Preview)_Post
capability: scorecards-goals/scorecards/create
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 217 — Scorecards_(Preview)_Post

## Use this when

- You want to start a brand-new goal-tracking scorecard in a specific Power BI workspace.
- You need a scorecard's initial name and, optionally, a description set at the moment it's created.
- You want a sensitivity label applied to a new scorecard and its underlying dataset as soon as it's provisioned.
- You're setting up a new area for tracking goals and need the scorecard container to exist before any goals can be added to it.
- You want the id of a freshly created scorecard returned immediately so it can be referenced by subsequent operations.
