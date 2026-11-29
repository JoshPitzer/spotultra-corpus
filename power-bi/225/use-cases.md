---
plane: PowerBI
spotultra_id: "225"
operation_id: Goals_(Preview)_GetByID
capability: scorecards-goals/goals/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 225 — Goals_(Preview)_GetByID

## 1. Checking a single goal's details before editing it

Someone about to change a goal's dates or description wants to see its exact current values first. Retrieving the goal by its ID returns its current properties without needing to pull the whole scorecard's goal list.

## 2. Confirming a goal's status-rule and permission state

A user wants to know whether a particular goal already has status rules configured and what access level they hold on it. Retrieving that one goal by ID returns `hasStatusRules` and `permissions` directly.

## 3. Verifying a goal's properties right after creating or updating it

After adding or modifying a goal, someone wants to confirm the change is reflected correctly. Retrieving the goal by its ID returns its current state for confirmation.
