---
plane: Fabric
spotultra_id: "421"
operation_id: LivySessions_ListLivySessions
capability: lakehouse/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 421 — LivySessions_ListLivySessions

## Commonly confused with

### Fabric 422 — LivySessions_GetLivySession

This sibling retrieves a single Livy session by its ID rather than the full list.

Choose Fabric 422 when: the Livy session's ID is already known and only that one session's details are needed.
Choose this operation when: the goal is to enumerate all Livy sessions tied to the Lakehouse, not to look up one by ID.

### Fabric 423 — LivySessions_List_Livy_Sessions_(beta)

This sibling is the beta-flagged variant of the same list call this operation performs, on the same Lakehouse, but it adds server-side filtering by submitted date, ended date, submitter ID, and session state.

Choose Fabric 423 when: the listing needs to be filtered server-side — for example, to only Succeeded sessions from a given user or date range — and using a Beta-release API is acceptable.
Choose this operation when: the goal is the general-availability listing of all Livy sessions on the Lakehouse without needing built-in filtering.
