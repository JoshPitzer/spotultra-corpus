---
plane: Fabric
spotultra_id: "516"
operation_id: LivySessions_ListLivySessions
capability: notebook/livy-sessions/list
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 516 — LivySessions_ListLivySessions

## Use this when

- Someone wants to see every Spark session or Spark batch run that has been executed against a specific notebook.
- A recent notebook run needs to be found among that notebook's session history to check whether it succeeded, failed, or is still in progress.
- Someone is troubleshooting a notebook and needs to review the resource sizing (driver/executor memory and cores, number of executors) that recent sessions used.
- A caller needs to page through the complete history of a notebook's Livy sessions, following the continuation token until no more pages remain.
- Someone wants to know how long a notebook's sessions typically spend queued versus running, using the duration fields on each session record.
- An audit or monitoring task needs the submitter identity and submission time recorded for each session run against this notebook.
