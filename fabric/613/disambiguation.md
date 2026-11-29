---
plane: Fabric
spotultra_id: "613"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: spark/spark-job-definition-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 613 — LivySessions_List_Livy_Sessions_(beta)

## Commonly confused with

### Fabric 611 — LivySessions_ListLivySessions

This sibling is the stable, release version of listing Livy sessions for the same Spark job definition, invoked with no `beta` parameter needed, and does not accept the date-range, state, or submitter filters this beta version supports.

Choose Fabric 611 when: the stable release contract is wanted, or filtering by date/state/submitter is not needed.
Choose this operation when: the listing needs to be filtered by submitted/end date, state, or submitter, or an integration depends on this beta contract's filtering capability.

### Fabric 612 — LivySessions_GetLivySession

This sibling retrieves one specific Livy session by its `livyId` rather than a filterable list of sessions for the Spark job definition.

Choose Fabric 612 when: the Livy session's ID is already known and only that one session's details are needed.
Choose this operation when: a filtered set of the item's run history needs to be discovered or browsed.
