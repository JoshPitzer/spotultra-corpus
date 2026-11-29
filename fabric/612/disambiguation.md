---
plane: Fabric
spotultra_id: "612"
operation_id: LivySessions_GetLivySession
capability: spark/spark-job-definition-livy-sessions/get
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions/{livyId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 612 — LivySessions_GetLivySession

## Commonly confused with

### Fabric 611 — LivySessions_ListLivySessions

This sibling returns all Livy sessions for the Spark job definition rather than one session identified by its ID.

Choose Fabric 611 when: the full run history needs to be discovered or browsed, and no specific session ID is known yet.
Choose this operation when: the session's `livyId` is already known and only that session's details are needed.

### Fabric 613 — LivySessions_List_Livy_Sessions_(beta)

This sibling returns a filterable list of Livy sessions for the Spark job definition (by date, state, or submitter) rather than one session identified by its ID.

Choose Fabric 613 when: the run history needs to be searched or filtered down from many sessions.
Choose this operation when: the specific session's `livyId` is already known.
