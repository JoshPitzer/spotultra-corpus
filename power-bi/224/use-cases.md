---
plane: PowerBI
spotultra_id: "224"
operation_id: Goals_(Preview)_DeleteByID
capability: scorecards-goals/goals/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 224 — Goals_(Preview)_DeleteByID

## 1. Removing an abandoned goal from a scorecard

A team decides an objective they were tracking is no longer relevant. Deleting the goal by its ID removes it from the scorecard entirely so it no longer appears alongside active goals.

## 2. Cleaning up a test goal after validating a scorecard

Someone created a goal to try out the scorecard's hierarchy or formatting and now wants it gone. Deleting that specific goal by ID removes just that test entry without touching any other goal on the scorecard.

## 3. Retiring a superseded goal during a scorecard reorganization

While restructuring a scorecard, an owner identifies a goal that has been replaced by a newer one and wants the old one removed outright rather than left in place. Deleting the old goal by its ID takes it off the scorecard for good.
