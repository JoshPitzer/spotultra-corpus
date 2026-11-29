---
plane: Fabric
spotultra_id: "518"
operation_id: LivySessions_List_Livy_Sessions_(beta)
capability: notebook/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions?beta=true
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 518 — LivySessions_List_Livy_Sessions_(beta)

## 1. Finding only the failed runs for a notebook

An engineer wants to see only the sessions on a notebook that ended in a `Failed` state, without paging through every successful run first. Listing this notebook's sessions with the beta contract's `state` filter set to `Failed` returns just the matching sessions.

## 2. Narrowing a notebook's session history to a specific submitter

A reviewer needs to see only the Livy sessions on a notebook that were submitted by one particular service principal, to confirm what an automated pipeline has been running. Listing this notebook's sessions with the beta contract's `submitter.Id` filter returns only that submitter's sessions.

## 3. Auditing a specific time window of notebook activity

Someone investigating an incident wants to see only the sessions on a notebook that were submitted between two specific timestamps on the day of the incident. Listing this notebook's sessions with the beta contract's `submittedDateTime` and `endDateTime` filters narrows the result to that window instead of returning the notebook's entire session history.
