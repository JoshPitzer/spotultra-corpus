---
plane: Fabric
spotultra_id: "422"
operation_id: LivySessions_GetLivySession
capability: lakehouse/livy-sessions/get
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions/{livyId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 422 — LivySessions_GetLivySession

## Commonly confused with

### Fabric 421 — LivySessions_ListLivySessions

This sibling returns every Livy session tied to the Lakehouse rather than one session by ID.

Choose Fabric 421 when: the session's ID isn't known yet, or the goal is to see all Livy sessions on the Lakehouse at once.
Choose this operation when: the session's ID is already known and only its properties are needed.

### Fabric 423 — LivySessions_List_Livy_Sessions_(beta)

This sibling returns a filtered list of Livy sessions on the Lakehouse rather than one session by ID.

Choose Fabric 423 when: the goal is a filtered list of multiple sessions (by date, submitter, or state), not a single known session.
Choose this operation when: the session's exact ID is already known and only that one session's details are needed.
