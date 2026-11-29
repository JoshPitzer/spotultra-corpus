---
plane: Fabric
spotultra_id: "423"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: lakehouse/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 423 — LivySessions_List_Livy_Sessions_(beta)

## Commonly confused with

### Fabric 421 — LivySessions_ListLivySessions

This sibling is the general-availability variant of the same list call this operation performs, on the same Lakehouse, but without the submitted-date, ended-date, submitter, or state filters this Beta variant adds.

Choose Fabric 421 when: a stable, general-availability listing of all Livy sessions on the Lakehouse is preferred, with no need for server-side filtering.
Choose this operation when: the listing needs to be filtered server-side — for example, to only Succeeded sessions from a given user or date range — and using a Beta-release API is acceptable.

### Fabric 422 — LivySessions_GetLivySession

This sibling retrieves a single Livy session by its ID rather than a filtered list of sessions.

Choose Fabric 422 when: the session's exact ID is already known and only that one session's details are needed.
Choose this operation when: the goal is a filtered list of multiple sessions on the Lakehouse, not one already-identified session.
