---
plane: Fabric
spotultra_id: "611"
operation_id: LivySessions_ListLivySessions
capability: spark/spark-job-definition-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 611 — LivySessions_ListLivySessions

## Commonly confused with

### Fabric 613 — LivySessions_List_Livy_Sessions_(beta)

This sibling is the beta variant of listing Livy sessions for the same Spark job definition, invoked with `?beta=true`, and additionally supports filtering by submitted/end date, submitter, and state — filters this stable version does not accept.

Choose Fabric 613 when: the listing needs to be filtered by date range, submitter, or session state, or an integration depends on this beta/preview contract (provided for evaluation and development purposes only, not recommended for production use).
Choose this operation when: an unfiltered, stable-contract listing of all Livy sessions for the item is enough.

### Fabric 612 — LivySessions_GetLivySession

This sibling retrieves one specific Livy session by its `livyId` rather than listing all sessions for the Spark job definition.

Choose Fabric 612 when: the Livy session's ID is already known and only that one session's details are needed.
Choose this operation when: the full run history of the Spark job definition needs to be discovered or browsed.
