---
plane: Fabric
spotultra_id: "518"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: notebook/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 518 — LivySessions_List_Livy_Sessions_(beta)

## Use this when

- Someone needs only the notebook's Livy sessions that were submitted within a particular time window, using a submitted-date-time filter instead of scanning the full history.
- A caller wants only the sessions that ended within a specific date range, using an ended-date-time filter.
- Someone needs to see only the sessions submitted by one particular person or service principal, filtering by submitter ID.
- A troubleshooting task needs only the sessions currently in a specific state (for example, only `Failed` or only `InProgress` sessions) for this notebook.
- Someone is building against the evaluation/beta contract for this notebook's Livy session listing and is prepared for the API to change before it becomes stable.
- A caller needs any combination of the above filters together with pagination to work through a large, narrowed set of this notebook's sessions.
