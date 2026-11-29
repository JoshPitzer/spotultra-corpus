---
plane: PowerBI
spotultra_id: "218"
operation_id: Scorecards_(Preview)_DeleteByID
capability: scorecards-goals/scorecards/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 218 — Scorecards_(Preview)_DeleteByID

## 1. Removing a scorecard created by mistake

Someone accidentally created a duplicate or test scorecard in a workspace and wants it permanently removed now that its id is known.

## 2. Decommissioning a finished goal-tracking initiative

A team's goal-tracking effort has concluded and its scorecard is no longer needed, so an administrator removes the scorecard from the workspace to keep the workspace tidy.

## 3. Cleaning up a workspace's scorecard inventory

After reviewing the list of scorecards in a workspace, an owner identifies one that is stale or unused and deletes that specific scorecard by its id, leaving the rest of the workspace's scorecards untouched.
