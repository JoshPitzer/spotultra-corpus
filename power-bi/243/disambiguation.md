---
plane: PowerBI
spotultra_id: "243"
operation_id: Scorecards_(Preview)_GetScorecardByReportId
capability: scorecards-goals/scorecards/get-by-report-id
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards/GetScorecardByReportId(reportId={reportId})
host: api.powerbi.com
is_write: false
document: disambiguation
---

# PowerBI 243 — Scorecards_(Preview)_GetScorecardByReportId

## Commonly confused with

### PowerBI 219 — Scorecards_(Preview)_GetByID

This retrieves a scorecard by its OWN id, not by a linked report's id; its `$expand` also supports `notes` in addition to `goals`, `goalValues`, and `aggregations`, which this operation's `$expand` does not list.

Choose PowerBI 219 when: the scorecard's own id is already known, or expanded `notes` data is needed.
Choose this operation when: only the linked report's id is known, not the scorecard's own id.

### PowerBI 216 — Scorecards_(Preview)_Get

This lists all scorecards in a group rather than looking one up from a report id.

Choose PowerBI 216 when: the full set of scorecards in a workspace is needed.
Choose this operation when: a specific report's linked scorecard needs to be found from that report's id.

### PowerBI 217 — Scorecards_(Preview)_Post

This creates a new scorecard rather than looking up an existing one by report id.

Choose PowerBI 217 when: no scorecard exists yet and one needs to be created.
Choose this operation when: a scorecard already exists and is being located via its linked report's id.

### PowerBI 218 — Scorecards_(Preview)_DeleteByID

This permanently removes a scorecard by its own id rather than looking one up by report id.

Choose PowerBI 218 when: a scorecard, once identified, should be permanently removed.
Choose this operation when: the goal is only to find the scorecard linked to a known report.

### PowerBI 220 — Scorecards_(Preview)_PatchByID

This updates a scorecard's properties by the scorecard's own id rather than looking one up by report id.

Choose PowerBI 220 when: an already-identified scorecard's properties need to change.
Choose this operation when: the goal is only to find a scorecard from a known report id.

### PowerBI 221 — Scorecards_(Preview)_MoveGoals

This reorders or reparents goals within a scorecard identified by its own id rather than looking one up by report id.

Choose PowerBI 221 when: a goal within an already-identified scorecard needs to be moved.
Choose this operation when: the goal is only to find the scorecard behind a known report.
