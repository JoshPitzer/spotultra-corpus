---
plane: PowerBI
spotultra_id: "230"
operation_id: Goals_(Preview)_RefreshGoalCurrentValue
capability: scorecards-goals/goals/refresh-current-value
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/RefreshGoalCurrentValue()
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 230 — Goals_(Preview)_RefreshGoalCurrentValue

## 1. Pulling the latest current value before a review meeting

Someone preparing a scorecard for a status review wants a goal's current value to reflect the freshest available data rather than the last scheduled refresh. Triggering a current-value refresh requests an up-to-date pull right before the meeting.

## 2. Reflecting an underlying data update immediately

After updating the dataset that feeds a goal's current value, someone wants that new data to show up on the goal without waiting for the next automatic refresh cycle. Triggering a refresh of the current value requests that pull on demand.

## 3. Retrying a refresh after fixing a connection problem

A goal's current-value refresh previously failed because of an authorization or model issue that has now been resolved. Triggering the refresh again schedules a new attempt to pull the current value through the fixed connection.
