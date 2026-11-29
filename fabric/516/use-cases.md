---
plane: Fabric
spotultra_id: "516"
operation_id: LivySessions_ListLivySessions
capability: notebook/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 516 — LivySessions_ListLivySessions

## 1. Reviewing a notebook's recent run history

A data engineer wants to see all the Spark sessions and batch runs that have executed against a particular notebook recently, to check which ones succeeded and which failed. Listing the notebook's Livy sessions surfaces every recorded run with its state, timestamps, and duration, without needing to know any individual session's ID in advance.

## 2. Investigating slow or resource-heavy notebook runs

Someone troubleshooting performance wants to compare the driver and executor memory/core allocations and the queued versus running durations across a notebook's past sessions. Listing all Livy sessions for the notebook returns these resource-sizing and timing fields for every session, making it possible to spot patterns without opening each run individually.

## 3. Auditing who has run a notebook and when

A workspace administrator or auditor needs a record of which principals submitted Spark work against a specific notebook and when it was submitted. Listing the notebook's Livy sessions returns the submitter identity and submission time for every session on record, paginated as needed for notebooks with a long run history.
