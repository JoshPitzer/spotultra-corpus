---
plane: PowerBI
spotultra_id: "216"
operation_id: Scorecards_(Preview)_Get
capability: scorecards-goals/scorecards/list
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 216 — Scorecards_(Preview)_Get

## Commonly confused with

### PowerBI 217 — Scorecards_(Preview)_Post

This creates a new scorecard in the workspace rather than listing the scorecards that already exist.

Choose PowerBI 217 when: the goal is to bring a brand-new scorecard into existence in a workspace.
Choose this operation when: the goal is to see the scorecards that already exist in a workspace.

### PowerBI 218 — Scorecards_(Preview)_DeleteByID

This deletes one specific scorecard, identified by its id, rather than listing all scorecards in a workspace.

Choose PowerBI 218 when: the goal is to permanently remove one specific scorecard.
Choose this operation when: the goal is to see which scorecards exist, not to remove any of them.

### PowerBI 219 — Scorecards_(Preview)_GetByID

This retrieves one specific scorecard by its own id, optionally expanding its goals, goal values, aggregations, and notes, rather than listing all scorecards in a workspace.

Choose PowerBI 219 when: the id of a specific scorecard is already known and its details (optionally with expanded goal data) are needed.
Choose this operation when: the full set of scorecards in a workspace is needed, not the details of one already-identified scorecard.

### PowerBI 220 — Scorecards_(Preview)_PatchByID

This updates the properties of one specific scorecard rather than listing all scorecards in a workspace.

Choose PowerBI 220 when: the goal is to change a specific scorecard's name, description, permissions, column settings, or other properties.
Choose this operation when: the goal is only to see what scorecards exist, not to change any of them.

### PowerBI 221 — Scorecards_(Preview)_MoveGoals

This reorders or reparents goals within one specific scorecard rather than listing scorecards.

Choose PowerBI 221 when: the goal is to change the rank or parent of a goal inside a scorecard whose id is already known.
Choose this operation when: the goal is to enumerate the scorecards in a workspace, not to rearrange goals inside one of them.

### PowerBI 243 — Scorecards_(Preview)_GetScorecardByReportId

This looks up the single scorecard linked to a specific internal report id rather than listing every scorecard in a workspace.

Choose PowerBI 243 when: the report id that a scorecard is built on is known, and the associated scorecard is needed.
Choose this operation when: the goal is a full inventory of scorecards in the workspace, not a lookup from a known report id.
