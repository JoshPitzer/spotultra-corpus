---
plane: PowerBI
spotultra_id: "242"
operation_id: GoalsStatusRules_(Preview)_Post
capability: scorecards-goals/goal-status-rules/set
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 242 — GoalsStatusRules_(Preview)_Post

## 1. Automating status for a newly created goal

After adding a new goal to a scorecard, an owner wants its status to update itself as check-ins come in, so they define status rules comparing the goal's `Value` against thresholds for At risk and Behind.

## 2. Correcting a goal's status thresholds

A goal's rules were flagging it as "Behind" too aggressively, so its owner submits a new, complete set of rules with adjusted thresholds, replacing the previous rule set.

## 3. Setting a default status for goals with no matching rule

A team wants any goal check-in that doesn't match one of its specific conditions to fall back to "On track" rather than an undefined state, so they set that as the `defaultOutput` when defining the goal's status rules.
