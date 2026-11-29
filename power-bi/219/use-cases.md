---
plane: PowerBI
spotultra_id: "219"
operation_id: Scorecards_(Preview)_GetByID
capability: scorecards-goals/scorecards/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 219 — Scorecards_(Preview)_GetByID

## 1. Opening a specific scorecard someone selected

After a person picks one scorecard out of a workspace's list, the application needs that scorecard's full current details — name, description, dataset, and permissions — to display it.

## 2. Loading a scorecard with all of its goals in one call

Someone building a dashboard view of a scorecard wants the scorecard's properties along with its goals, their goal values, and their aggregations returned together, using `$expand`, instead of making separate calls for each.

## 3. Confirming a scorecard's provisioning finished

After creating a scorecard, an integration polls this operation using the scorecard's id to check whether `provisioningStatus` has reached `Completed` before proceeding to add goals to it.
