---
plane: PowerBI
spotultra_id: "217"
operation_id: Scorecards_(Preview)_Post
capability: scorecards-goals/scorecards/create
method: POST
path: /v1.0/myorg/groups/{groupId}/scorecards
host: api.powerbi.com
is_write: true
document: disambiguation
---

# PowerBI 217 — Scorecards_(Preview)_Post

## Commonly confused with

### PowerBI 216 — Scorecards_(Preview)_Get

This lists the scorecards that already exist in a workspace rather than creating a new one.

Choose PowerBI 216 when: the goal is to see what scorecards already exist in a workspace.
Choose this operation when: the goal is to bring a brand-new scorecard into existence.

### PowerBI 218 — Scorecards_(Preview)_DeleteByID

This permanently removes an existing scorecard rather than creating one.

Choose PowerBI 218 when: the goal is to remove a scorecard that is no longer needed.
Choose this operation when: the goal is to add a new scorecard to a workspace.

### PowerBI 219 — Scorecards_(Preview)_GetByID

This reads an existing scorecard's details by its own id rather than creating a new scorecard.

Choose PowerBI 219 when: the goal is to view a specific, already-existing scorecard's details.
Choose this operation when: the scorecard doesn't exist yet and needs to be created first.

### PowerBI 220 — Scorecards_(Preview)_PatchByID

This updates the properties of an existing scorecard rather than creating a new one.

Choose PowerBI 220 when: the goal is to change the name, description, permissions, or other properties of a scorecard that already exists.
Choose this operation when: the scorecard doesn't yet exist and must first be created.

### PowerBI 221 — Scorecards_(Preview)_MoveGoals

This reorders or reparents goals inside an existing scorecard rather than creating a scorecard.

Choose PowerBI 221 when: a scorecard already exists and its goals need to be rearranged.
Choose this operation when: no scorecard exists yet for the goals to live in.

### PowerBI 243 — Scorecards_(Preview)_GetScorecardByReportId

This looks up an existing scorecard by the internal report id it's linked to, rather than creating a new scorecard.

Choose PowerBI 243 when: a scorecard's report id is known and the scorecard needs to be retrieved.
Choose this operation when: no scorecard exists yet and one must be created from scratch.
