---
plane: Fabric
spotultra_id: "596"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: spark/workspace-livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/spark/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 596 — LivySessions_List_Livy_Sessions_(beta)

## 1. Finding all failed Spark jobs in a workspace

An engineer wants to see only the Livy sessions that ended in a `Failed` state across a whole workspace, using the `state` filter to skip past successful and in-progress sessions.

## 2. Auditing one user's Spark activity

A team lead wants to review every Spark session a particular team member submitted across the workspace, using the `submitter.Id` filter to narrow the results to that person.

## 3. Reviewing Spark jobs from a specific time window

Someone investigating a capacity spike wants to see only the Livy sessions submitted or ended within a particular hour, using the `submittedDateTime` and `endDateTime` filters to scope the listing to that window.
