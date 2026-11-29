---
plane: Fabric
spotultra_id: "518"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: notebook/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 518 — LivySessions_List_Livy_Sessions_(beta)

## Commonly confused with

### Fabric 516 — LivySessions_ListLivySessions

This sibling is the identical listing capability on the stable, non-beta endpoint — it returns the same `LivySessions` response shape but accepts only `continuationToken`, with no `submittedDateTime`, `endDateTime`, `submitter.Id`, or `state` filters.

Choose Fabric 516 when: the full, unfiltered (aside from pagination) list of the notebook's Livy sessions is needed through the stable, production-ready contract.
Choose this operation when: the session list needs to be narrowed server-side by submitted/ended time, submitter, or state, and the beta contract's evaluation/development-only status is acceptable.

### Fabric 517 — LivySessions_GetLivySession

This sibling retrieves one specific Livy session by its `livyId` rather than listing (filtered or otherwise) all sessions for the notebook.

Choose Fabric 517 when: a specific session's ID is already known and only that one session's properties are needed.
Choose this operation when: a filtered or paginated list of the notebook's sessions needs to be browsed or enumerated.
