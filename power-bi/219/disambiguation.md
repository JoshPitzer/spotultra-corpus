---
plane: PowerBI
spotultra_id: "219"
operation_id: Scorecards_(Preview)_GetByID
capability: scorecards-goals/scorecards/get
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 219 — Scorecards_(Preview)_GetByID

## Commonly confused with

### PowerBI 216 — Scorecards_(Preview)_Get

This lists ALL scorecards in a workspace rather than retrieving ONE by its own id.

Choose PowerBI 216 when: the full set of scorecards in a workspace is needed, or the specific scorecard's id isn't yet known.
Choose this operation when: the target scorecard's own id is already known.

### PowerBI 217 — Scorecards_(Preview)_Post

This creates a new scorecard rather than reading an existing one.

Choose PowerBI 217 when: the scorecard doesn't exist yet and needs to be created.
Choose this operation when: the scorecard already exists and its details are needed.

### PowerBI 218 — Scorecards_(Preview)_DeleteByID

This permanently removes the scorecard rather than reading its details.

Choose PowerBI 218 when: the scorecard should be permanently removed.
Choose this operation when: the scorecard's details should only be viewed, not removed.

### PowerBI 220 — Scorecards_(Preview)_PatchByID

This writes changes to the scorecard's properties rather than only reading them.

Choose PowerBI 220 when: the scorecard's name, description, permissions, or other properties need to change.
Choose this operation when: only viewing the scorecard's current state is needed, with no change.

### PowerBI 221 — Scorecards_(Preview)_MoveGoals

This reorders or reparents goals within the scorecard rather than reading the scorecard's details.

Choose PowerBI 221 when: a goal within the scorecard needs to be moved to a new rank or parent.
Choose this operation when: the scorecard's own details are what's needed, not a change to its goals' arrangement.

### PowerBI 243 — Scorecards_(Preview)_GetScorecardByReportId

This retrieves a scorecard too, but by looking it up from a linked internal REPORT id rather than from the scorecard's own id; its `$expand` also supports fewer inline data types (`goals`, `goalValues`, and `aggregations`, but not `notes`) than this operation's `$expand` (which additionally supports `notes`).

Choose PowerBI 243 when: only the report id that a scorecard is built on is known, not the scorecard's own id.
Choose this operation when: the scorecard's own id is already known, or expanded `notes` data is needed in the response.
