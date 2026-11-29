---
plane: Fabric
spotultra_id: "516"
operation_id: LivySessions_ListLivySessions
capability: notebook/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 516 — LivySessions_ListLivySessions

## Commonly confused with

### Fabric 517 — LivySessions_GetLivySession

This sibling retrieves one specific Livy session by its `livyId` rather than listing all Livy sessions for the notebook.

Choose Fabric 517 when: the ID of a specific Livy session is already known and only that session's properties are needed.
Choose this operation when: the full set (or a page of the full set) of the notebook's Livy sessions needs to be enumerated.

### Fabric 518 — LivySessions_List_Livy_Sessions_(beta)

This sibling is the beta variant of the same listing capability, invoked with the required `?beta=true` query parameter, and it additionally accepts optional `submittedDateTime`, `endDateTime`, `submitter.Id`, and `state` filter query parameters that this stable operation does not support; both return the same `LivySessions` response shape.

Choose Fabric 518 when: the session list needs to be narrowed server-side by submitted/ended time, submitter, or state, and the beta contract's evaluation/development-only status is acceptable.
Choose this operation when: the full, unfiltered (aside from pagination) list of the notebook's Livy sessions is needed through the stable, production-ready contract.
