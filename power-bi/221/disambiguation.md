---
plane: PowerBI
spotultra_id: "221"
operation_id: Scorecards_(Preview)_MoveGoals
capability: scorecards-goals/scorecards/move-goals
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/MoveGoals()
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 221 — Scorecards_(Preview)_MoveGoals

## Commonly confused with

### PowerBI 220 — Scorecards_(Preview)_PatchByID

This is a general scorecard property update — it changes fields like `name`, `description`, `permissions`, or `columnSettings` on the scorecard itself, rather than specifically reordering or reparenting a goal within it.

Choose PowerBI 220 when: the scorecard's own name, description, permissions, or column display settings need to change.
Choose this operation when: a goal's rank or parent within the scorecard's hierarchy needs to change.

### PowerBI 216 — Scorecards_(Preview)_Get

This lists all scorecards in a workspace rather than moving goals within one.

Choose PowerBI 216 when: the goal is to see which scorecards exist in a workspace.
Choose this operation when: a goal within an already-identified scorecard needs to be moved.

### PowerBI 217 — Scorecards_(Preview)_Post

This creates a brand-new scorecard rather than moving goals within an existing one.

Choose PowerBI 217 when: the scorecard doesn't exist yet.
Choose this operation when: the scorecard already exists and one of its goals needs repositioning.

### PowerBI 218 — Scorecards_(Preview)_DeleteByID

This permanently removes the scorecard rather than rearranging goals inside it.

Choose PowerBI 218 when: the entire scorecard should no longer exist.
Choose this operation when: the scorecard should be kept, only a goal's position within it should change.

### PowerBI 219 — Scorecards_(Preview)_GetByID

This reads the scorecard's details, optionally including its goals, without changing any goal's rank or parent.

Choose PowerBI 219 when: only viewing the scorecard and its goals is needed.
Choose this operation when: a goal's rank or parent needs to actually change.

### PowerBI 243 — Scorecards_(Preview)_GetScorecardByReportId

This looks up a scorecard by its linked report id rather than moving goals within it.

Choose PowerBI 243 when: the goal is only to find a scorecard from a known report id.
Choose this operation when: a goal within an already-identified scorecard needs to be moved.
