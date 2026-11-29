---
plane: PowerBI
spotultra_id: "220"
operation_id: Scorecards_(Preview)_PatchByID
capability: scorecards-goals/scorecards/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 220 — Scorecards_(Preview)_PatchByID

## 1. Renaming a scorecard after a reorg

A team's goal-tracking scorecard needs a new name and description to reflect a reorganization, and the change should apply to the existing scorecard rather than creating a new one.

## 2. Changing which columns a scorecard displays

An owner wants to hide the Notes and DueDate columns on a scorecard's display and keep only Name, Owner, Status, and Value visible, so they update the scorecard's `columnSettings`.

## 3. Adjusting a scorecard's permission level

After a change in who should be able to edit a scorecard, an administrator updates the scorecard's `permissions` property to reflect the new access level.
