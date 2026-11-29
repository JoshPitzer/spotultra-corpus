---
plane: Fabric
spotultra_id: "612"
operation_id: LivySessions_GetLivySession
capability: spark/spark-job-definition-livy-sessions/get
method: GET
path: /v1/workspaces/{workspaceId}/sparkJobDefinitions/{sparkJobDefinitionId}/livySessions/{livyId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 612 — LivySessions_GetLivySession

## 1. Diagnosing why a specific run failed

An engineer received an alert about a failed run of a Spark job definition, with the Livy session ID included in the alert. Fetching that session's details returns its `cancellationReason`, state, and timing so the engineer can diagnose what went wrong.

## 2. Confirming the compute sizing used for a specific run

A team wants to know exactly how many driver and executor cores a particular past run of a Spark job definition used, because that run is being cited as an example for capacity planning. Getting that Livy session by ID returns its exact compute sizing.

## 3. Verifying who submitted and when a run occurred

A workspace owner needs to confirm the submitter and exact start and end time of one specific run flagged during an audit. Retrieving that Livy session by its ID returns the submitter identity and full timing details for that run.
