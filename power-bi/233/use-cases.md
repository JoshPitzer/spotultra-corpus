---
plane: PowerBI
spotultra_id: "233"
operation_id: GoalValues_(Preview)_Post
capability: scorecards-goals/goal-values/create
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 233 — GoalValues_(Preview)_Post

## 1. Logging a weekly manual check-in for a goal

A team lead updates a manually tracked goal every Friday with its current progress. Posting a new check-in with that day's `value`, `target`, and `status` records the week's snapshot.

## 2. Backfilling missing history for a goal

A goal's history is missing an entry for a past date that was never recorded. Posting a check-in with that earlier `timestamp` adds the missing snapshot to the goal's timeline.

## 3. Recording a goal's first check-in right after it's created

Right after a new goal is added to a scorecard, someone wants to establish its initial current and target values. Posting the first check-in gives the goal a starting point on its timeline.
