---
plane: Fabric
spotultra_id: "929"
operation_id: LivySessions_GetNotebookDriverLog
capability: notebook/livy-sessions/get-driver-log
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}/applications/{appId}/logs
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 929 — LivySessions_GetNotebookDriverLog

## 1. Finding why a nightly notebook failed

A nightly notebook is listed as failed, with the message that its statements failed. The session of that run gives the session and application IDs, and `stdout` of its driver log ends with the traceback: a column name that does not exist, and the line that used it.

## 2. Finding the error of a SQL cell

A notebook in SQL failed. `stdout` shows no error, and `stderr` holds the line that begins with `Error:` and names what Spark did not accept.

## 3. Reading what a run printed

A notebook prints the number of rows it wrote. After a run without anyone watching, `stdout` shows the lines it printed.
