---
plane: PowerBI
spotultra_id: "220"
operation_id: Scorecards_(Preview)_PatchByID
capability: scorecards-goals/scorecards/update
method: PATCH
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 220 — Scorecards_(Preview)_PatchByID

## Commonly confused with

### PowerBI 219 — Scorecards_(Preview)_GetByID

This reads a scorecard's current details without changing them.

Choose PowerBI 219 when: only viewing the scorecard's current state is needed.
Choose this operation when: one or more of the scorecard's properties need to change.

### PowerBI 216 — Scorecards_(Preview)_Get

This lists all scorecards in a workspace rather than updating one.

Choose PowerBI 216 when: the goal is to see which scorecards exist in a workspace.
Choose this operation when: a specific, already-identified scorecard's properties need to change.

### PowerBI 217 — Scorecards_(Preview)_Post

This creates a brand-new scorecard rather than updating an existing one.

Choose PowerBI 217 when: the scorecard doesn't exist yet.
Choose this operation when: the scorecard already exists and its properties need to change.

### PowerBI 218 — Scorecards_(Preview)_DeleteByID

This permanently removes the scorecard rather than modifying its properties.

Choose PowerBI 218 when: the scorecard should no longer exist at all.
Choose this operation when: the scorecard should keep existing but with different properties.

### PowerBI 221 — Scorecards_(Preview)_MoveGoals

This is a narrower, goal-reordering-specific operation — it changes a goal's rank and parent within the scorecard's goal hierarchy via its own `goalToMove`/`newParent`/`newPrevious`/`newNext` request shape and returns no content, rather than accepting general scorecard property fields like `name`, `description`, `permissions`, or `columnSettings` and returning the updated scorecard.

Choose PowerBI 221 when: a goal inside the scorecard needs to be moved to a new rank or parent.
Choose this operation when: the scorecard's own properties — name, description, permissions, or column display settings — need to change.

### PowerBI 243 — Scorecards_(Preview)_GetScorecardByReportId

This looks up a scorecard by its linked report id rather than updating it.

Choose PowerBI 243 when: the goal is only to find a scorecard from a known report id.
Choose this operation when: an already-identified scorecard's properties need to change.
