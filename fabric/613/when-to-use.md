---
plane: Fabric
spotultra_id: "613"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: spark/spark-job-definition-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 613 — LivySessions_List_Livy_Sessions_(beta)

## Use this when

- You need to see only the runs of a Spark job definition that fall within a specific submitted or end date range.
- You want to filter a Spark job definition's run history down to sessions in a particular state, such as only failed or only in-progress runs.
- You need to find the runs of a Spark job definition submitted by one specific person or service principal.
- An existing integration was built against this beta filtering contract and still relies on its query parameters.
- You're narrowing down a long run history to a manageable set before investigating a specific incident.
