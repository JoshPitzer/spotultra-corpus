---
plane: PowerBI
spotultra_id: "219"
operation_id: Scorecards_(Preview)_GetByID
capability: scorecards-goals/scorecards/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 219 — Scorecards_(Preview)_GetByID

## Use this when

- You already know a specific scorecard's id and want its current details.
- You want a scorecard's goals, goal values, aggregations, or notes returned inline in the same response, rather than looked up separately.
- You need to confirm a specific scorecard's provisioning status, permissions, or associated dataset and report before acting on it.
- You're opening a specific scorecard someone selected from a list and need its full detail.
- You want to check a scorecard's current name or description after it may have changed.
