---
plane: PowerBI
spotultra_id: "223"
operation_id: Goals_(Preview)_Post
capability: scorecards-goals/goals/add
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 223 — Goals_(Preview)_Post

## 1. Adding a new top-level goal to a scorecard

A scorecard owner wants to track a new objective, such as a quarterly revenue target, that isn't yet represented on the scorecard. Posting a new goal with a name, start date, and completion date creates it as a fresh entry on the scorecard.

## 2. Building out a goal hierarchy under an existing objective

Someone wants to break a broad goal down into smaller sub-goals. Posting a new goal with `parentId` set to the existing goal's ID nests the new goal underneath it in the scorecard's hierarchy.

## 3. Creating a goal with a specific display format from the start

A team wants a new goal's values shown in a particular format, such as currency or percentage, from the moment it appears on the scorecard. Posting the goal with `valuesFormatString` set applies that formatting immediately upon creation.
