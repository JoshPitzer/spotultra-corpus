---
plane: PowerBI
spotultra_id: "226"
operation_id: Goals_(Preview)_PatchByID
capability: scorecards-goals/goals/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 226 — Goals_(Preview)_PatchByID

## 1. Correcting a goal's name or description

Someone notices a goal was given the wrong name or an outdated description when it was created. Patching the goal by its ID applies the corrected text without recreating the goal.

## 2. Reassigning a goal to a different parent in the hierarchy

A scorecard owner reorganizing the goal tree wants to move one goal so it sits under a different parent goal. Patching the goal's `parentId` moves it within the hierarchy.

## 3. Extending a goal's completion date

A goal's original deadline needs to be pushed out because the underlying work is taking longer than planned. Patching the goal's `completionDate` updates the deadline on the existing goal record.
