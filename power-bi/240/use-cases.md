---
plane: PowerBI
spotultra_id: "240"
operation_id: GoalsStatusRules_(Preview)_Delete
capability: scorecards-goals/goal-status-rules/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 240 — GoalsStatusRules_(Preview)_Delete

## 1. Clearing incorrectly configured status rules

A goal's status rules were set up with the wrong thresholds and are producing misleading statuses, so the owner removes all of the goal's status rules to stop the automatic computation before redefining them.

## 2. Switching a goal to manually managed status

A team decides a particular goal's status should be set by a person rather than computed automatically from its values, so they delete the goal's status rules to disable the rule-driven computation.

## 3. Removing stale rules from a goal that changed purpose

A goal was repurposed to track something different from what its original status rules were designed for, so the outdated rules are deleted before the goal is reconfigured.
