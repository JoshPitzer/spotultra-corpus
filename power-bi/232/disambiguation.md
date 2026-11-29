---
plane: PowerBI
spotultra_id: "232"
operation_id: GoalValues_(Preview)_Get
capability: scorecards-goals/goal-values/list
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals({goalId})/goalValues
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 232 — GoalValues_(Preview)_Get

## Commonly confused with

### PowerBI 233 — GoalValues_(Preview)_Post

This adds a new goal-value snapshot rather than listing existing ones.

Choose PowerBI 233 when: the goal is to record a brand-new check-in on the goal.
Choose this operation when: the goal is to see the check-ins that already exist for the goal.

### PowerBI 234 — GoalValues_(Preview)_DeleteByID

This deletes one specific goal-value snapshot (identified by timestamp) rather than listing all of them.

Choose PowerBI 234 when: the goal is to permanently remove one specific check-in by its timestamp.
Choose this operation when: the goal is to see the full list of the goal's check-ins.

### PowerBI 235 — GoalValues_(Preview)_GetByID

This retrieves ONE specific goal-value snapshot rather than listing ALL snapshots.

Choose PowerBI 235 when: only one already-known check-in, by its timestamp, is needed.
Choose this operation when: every check-in recorded for the goal is needed, not just one.

### PowerBI 236 — GoalValues_(Preview)_PatchByID

This updates one existing snapshot rather than listing them.

Choose PowerBI 236 when: the goal is to change the values on one existing check-in.
Choose this operation when: the goal is only to view the goal's existing check-ins, not modify any of them.
