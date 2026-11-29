---
plane: PowerBI
spotultra_id: "231"
operation_id: Goals_(Preview)_RefreshGoalTargetValue
capability: scorecards-goals/goals/refresh-target-value
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/RefreshGoalTargetValue()
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 231 — Goals_(Preview)_RefreshGoalTargetValue

## 1. Pulling the latest target value before a review meeting

Someone preparing a scorecard for a status review wants a goal's target value to reflect the freshest available data rather than the last scheduled refresh. Triggering a target-value refresh requests an up-to-date pull right before the meeting.

## 2. Reflecting an underlying data update immediately

After updating the dataset that feeds a goal's target value, someone wants that new data to show up on the goal without waiting for the next automatic refresh cycle. Triggering a refresh of the target value requests that pull on demand.

## 3. Retrying a refresh after fixing a connection problem

A goal's target-value refresh previously failed because of an authorization or model issue that has now been resolved. Triggering the refresh again schedules a new attempt to pull the target value through the fixed connection.
