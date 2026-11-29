---
plane: PowerBI
spotultra_id: "218"
operation_id: Scorecards_(Preview)_DeleteByID
capability: scorecards-goals/scorecards/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 218 — Scorecards_(Preview)_DeleteByID

## Commonly confused with

### PowerBI 216 — Scorecards_(Preview)_Get

This lists the scorecards in a workspace rather than removing one.

Choose PowerBI 216 when: the goal is to see which scorecards exist before deciding what to do with them.
Choose this operation when: a specific scorecard's id is already known and it should be permanently removed.

### PowerBI 217 — Scorecards_(Preview)_Post

This creates a new scorecard — the inverse of removing one.

Choose PowerBI 217 when: the goal is to bring a new scorecard into existence.
Choose this operation when: an existing scorecard should be permanently removed.

### PowerBI 219 — Scorecards_(Preview)_GetByID

This reads a scorecard's details without removing it.

Choose PowerBI 219 when: the goal is only to view a specific scorecard's current details.
Choose this operation when: the scorecard should be permanently removed, not just viewed.

### PowerBI 220 — Scorecards_(Preview)_PatchByID

This modifies a scorecard's properties in place rather than removing the scorecard.

Choose PowerBI 220 when: the scorecard should keep existing but with changed properties.
Choose this operation when: the scorecard itself should no longer exist.

### PowerBI 221 — Scorecards_(Preview)_MoveGoals

This reorders or reparents goals within a scorecard rather than deleting the scorecard.

Choose PowerBI 221 when: the scorecard should be kept, only its goals' order or hierarchy needs to change.
Choose this operation when: the entire scorecard should be permanently removed.

### PowerBI 243 — Scorecards_(Preview)_GetScorecardByReportId

This looks up a scorecard by its linked report id rather than deleting it.

Choose PowerBI 243 when: the goal is to find a scorecard from a known report id, not to remove it.
Choose this operation when: a specific scorecard, once identified by its own id, should be permanently removed.
