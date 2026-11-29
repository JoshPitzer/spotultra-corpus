---
plane: PowerBI
spotultra_id: "221"
operation_id: Scorecards_(Preview)_MoveGoals
capability: scorecards-goals/scorecards/move-goals
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/MoveGoals()
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 221 — Scorecards_(Preview)_MoveGoals

## 1. Reordering priority goals to the top of a scorecard

A scorecard owner wants their most important goal to appear above its current sibling goals, so they move it to a new position relative to a chosen next-sibling.

## 2. Nesting a sub-goal under a different parent goal

As a team's goal structure evolves, a sub-goal that was tracked under one parent goal needs to move under a different parent goal within the same scorecard, reflecting the new organizational grouping.

## 3. Reversing the display order of a set of goals

A scorecard owner wants a set of sibling goals to display in the opposite order from how they currently appear, and repeatedly repositions each goal relative to its new neighbors to reverse the ranking.
