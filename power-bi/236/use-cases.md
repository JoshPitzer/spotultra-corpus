---
plane: PowerBI
spotultra_id: "236"
operation_id: GoalValues_(Preview)_PatchByID
capability: scorecards-goals/goal-values/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 236 — GoalValues_(Preview)_PatchByID

## 1. Correcting a mistyped value on a past check-in

Someone notices that a check-in recorded a few weeks ago has an incorrect current value due to a data-entry mistake. Patching that check-in by its timestamp fixes the value without disturbing any other date's entry.

## 2. Updating a check-in's status after further review

A check-in was initially logged as "On track," but a later review shows it should have been "At risk." Patching the check-in's `status` for that date reflects the corrected assessment.

## 3. Adding a forecast to an existing check-in

A check-in was recorded without a forecast figure, and one is now available. Patching the check-in to add the `forecast` value enriches the existing snapshot without creating a duplicate entry.
