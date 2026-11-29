---
plane: PowerBI
spotultra_id: "241"
operation_id: GoalsStatusRules_(Preview)_Get
capability: scorecards-goals/goal-status-rules/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 241 — GoalsStatusRules_(Preview)_Get

## 1. Reviewing why a goal shows a particular status

Someone looking at a goal marked "At risk" wants to understand exactly which condition and threshold triggered that status, so they retrieve the goal's status rules to see the rule that produced it.

## 2. Auditing status rule configuration before making a change

Before adjusting a goal's status rules, an owner first retrieves the goal's current rules and default output so they know the starting point they're changing.

## 3. Confirming status rules were saved as expected

After a previous update to a goal's status rules, an integration retrieves the rules again to confirm the conditions and default output persisted correctly.
