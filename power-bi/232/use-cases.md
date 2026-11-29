---
plane: PowerBI
spotultra_id: "232"
operation_id: GoalValues_(Preview)_Get
capability: scorecards-goals/goal-values/list
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 232 — GoalValues_(Preview)_Get

## 1. Charting a goal's progress over time

Someone wants to plot how a goal's current value has trended against its target across every recorded check-in. Reading the goal's value check-ins returns the full dated series needed to build that chart.

## 2. Reviewing status changes across a goal's history

A manager wants to see when a goal moved between statuses such as On track, At risk, or Behind. Reading the goal's check-ins returns each dated entry's `status`, showing exactly when it changed.

## 3. Pulling check-ins together with their notes for a progress report

Someone preparing a written progress report wants both the numeric check-in history and the commentary attached to each one. Reading the goal's value check-ins with `$expand=notes` returns both in a single response.
