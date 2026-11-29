---
plane: PowerBI
spotultra_id: "223"
operation_id: Goals_(Preview)_Post
capability: scorecards-goals/goals/add
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 223 — Goals_(Preview)_Post

## Use this when

- You want to add a brand-new goal to an existing scorecard.
- You're setting a goal's name along with its start and completion dates at the moment it's created.
- You want the new goal to be nested underneath an existing goal in the scorecard's hierarchy, by supplying its parent goal's ID.
- You want the new goal to display its values or dates using a particular custom format string from the moment it's created.
- You need the newly created goal's server-assigned ID back immediately so you can attach value check-ins or notes to it right away.
