---
plane: Fabric
spotultra_id: "517"
operation_id: LivySessions_GetLivySession
capability: notebook/livy-sessions/get
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 517 — LivySessions_GetLivySession

## Commonly confused with

### Fabric 516 — LivySessions_ListLivySessions

This sibling lists all Livy sessions for this notebook, paginated, rather than retrieving one specific session by ID.

Choose Fabric 516 when: the notebook's session ID is not yet known, or the full set of sessions needs to be browsed or enumerated.
Choose this operation when: a specific session's `livyId` is already known and only that one session's properties are needed.

### Fabric 518 — LivySessions_List_Livy_Sessions_(beta)

This sibling lists all Livy sessions for this notebook via the beta endpoint (`?beta=true`), with optional server-side filters for submitted/ended time, submitter, and state, rather than retrieving one specific session by ID.

Choose Fabric 518 when: a filtered or browsable list of the notebook's sessions is needed and the beta contract's evaluation/development-only status is acceptable.
Choose this operation when: a specific session's `livyId` is already known and only that one session's properties are needed.
