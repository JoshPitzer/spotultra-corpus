---
plane: PowerBI
spotultra_id: "234"
operation_id: GoalValues_(Preview)_DeleteByID
capability: scorecards-goals/goal-values/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 234 — GoalValues_(Preview)_DeleteByID

## 1. Removing a mistakenly entered check-in

Someone accidentally recorded a check-in for the wrong date on a manually tracked goal. Deleting that check-in by its timestamp removes the incorrect entry from the goal's timeline.

## 2. Clearing a duplicate check-in

Two check-ins were entered for the same day by mistake, and one needs to be removed. Deleting the extra check-in by its timestamp leaves the correct one in place.

## 3. Removing a test check-in used while setting up a goal

While configuring a new goal, someone posted a placeholder check-in just to confirm the setup worked. Deleting that test check-in by its timestamp cleans it off the goal's real timeline.
