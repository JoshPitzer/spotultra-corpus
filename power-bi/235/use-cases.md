---
plane: PowerBI
spotultra_id: "235"
operation_id: GoalValues_(Preview)_GetByID
capability: scorecards-goals/goal-values/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues({timestamp})
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 235 — GoalValues_(Preview)_GetByID

## 1. Checking a specific day's recorded value before correcting it

Someone suspects a particular date's check-in has an incorrect value and wants to confirm it before deciding whether to fix it. Retrieving that check-in by its timestamp returns its exact recorded values.

## 2. Reading a check-in's notes for a specific date

A reviewer wants to see the commentary attached to one particular day's progress update. Retrieving that check-in returns both the numbers and the notes for that date together, because the call always sends `$expand=notes`.

## 3. Confirming a check-in was recorded correctly after posting it

Right after posting a new check-in for a goal, someone wants to confirm it was saved with the right values. Retrieving that check-in by its timestamp returns its current state for confirmation.
