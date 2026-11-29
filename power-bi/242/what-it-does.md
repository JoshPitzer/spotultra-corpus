---
plane: PowerBI
spotultra_id: "242"
operation_id: GoalsStatusRules_(Preview)_Post
capability: scorecards-goals/goal-status-rules/set
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules
host: api.powerbi.com
is_write: true
document: what-it-does
---

# PowerBI 242 — GoalsStatusRules_(Preview)_Post

## Operation

POST `/v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/statusRules` — PowerBI plane, `api.powerbi.com`.

## What it does

This operation defines the status rules for one specific goal within one specific scorecard, whether or not that goal already has status rules — its documented summary is "Creates or updates status rules of a goal." Status rules describe, as a list of conditions, when a goal's automatically computed status should become Not started, On track, At risk, Behind, Overdue, or Completed, based on comparing a field such as `Value`, `Timestamp`, or `Change` against a threshold value or a percentage of another field.

The caller supplies a `defaultOutput` — the status applied when none of the rules' conditions match — and, optionally, the list of rules themselves. Because the request always supplies the full set of rules to apply, sending this request again for the same goal replaces the existing rule set with whatever is in the new request, rather than adding to or partially modifying it.

## What it returns or changes

This is a write operation: it sets the status rule definitions (`defaultOutput` and `rules`) on the specified goal, updating `lastModifiedTime`. The response returns the resulting `Goals.Rules.GoalStatusRules` object: `defaultOutput`, `goalObjectId`, `scorecardObjectId`, `lastModifiedTime`, and `rules`.

## Who can call it and at what scope

The write is scoped to the status rules of one specific goal, identified by `goalId`, within one specific scorecard, identified by `scorecardId`, within one specific named workspace (group) identified by `groupId` in the path — not tenant-wide. The caller needs the delegated scope Dataset.ReadWrite.All.

## Limitations

None stated beyond the required scope. This is a Preview operation, as indicated by "(Preview)" in its name.
