---
plane: Fabric
spotultra_id: "613"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: spark/spark-job-definition-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 613 — LivySessions_List_Livy_Sessions_(beta)

## 1. Investigating failed runs within a time window

A support engineer needs to find every failed run of a specific Spark job definition that occurred during a particular incident window. Using this operation's date-range and state filters narrows the result to just the failed runs in that window, instead of scanning the full run history.

## 2. Auditing one person's job submissions

A workspace owner wants to see every run a specific team member submitted against a given Spark job definition. Filtering by `submitter.Id` on this operation returns only that person's submitted sessions.

## 3. Building a filtered-listing integration during evaluation

A team evaluating Spark job definition monitoring needs date-range, state, and submitter filtering that the stable listing operation (Fabric 611) does not offer. Calling this operation with `beta=true` gives access to those filtering parameters, with the understanding that the beta contract is for evaluation and development purposes and is not recommended for production use.
