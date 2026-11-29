---
plane: PowerBI
spotultra_id: "221"
operation_id: Scorecards_(Preview)_MoveGoals
capability: scorecards-goals/scorecards/move-goals
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/MoveGoals()
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 221 — Scorecards_(Preview)_MoveGoals

## Use this when

- You want to reorder goals within a scorecard, for example moving a goal above or below its current siblings.
- You want to nest a goal under a different parent goal within the same scorecard's hierarchy.
- You need to reverse the display order of a set of sibling goals on a scorecard.
- You're reorganizing which goals are grouped together under a shared parent goal, without changing the goals' own values or targets.
- You want to move a goal to become the top-level goal, or move it out from under its current parent.
