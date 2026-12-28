---
plane: Fabric
spotultra_id: "929"
operation_id: LivySessions_GetNotebookDriverLog
capability: notebook/livy-sessions/get-driver-log
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}/applications/{appId}/logs
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
note: Spark only: a plain Python notebook has no log, and its error can be read only if the code catches it and returns it with `notebookutils.notebook.exit`, read by fabric/514. Some Spark runs have no log either: the reply is then a 404. Take `livyId` from the session whose `jobInstanceId` is the ID of the run; `appId` is the `sparkApplicationId` of the same session. Read `stdout` first: the error of Python code is near its end. The error of a SQL cell is only in `stderr`: search it for `Error: [`, with which the line begins.
---

# Fabric 929 — LivySessions_GetNotebookDriverLog

## Operation

GET `/v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}/applications/{appId}/logs` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the driver log of one Spark session of a notebook. It holds what the code printed and, when a run failed, the error that stopped it with the line of the cell, which the run and the session do not give.

The session is named by `livyId` and its application by `appId`. Both stand in one record of fabric/516, as `livyId` and `sparkApplicationId`. `fileName` chooses one of the two files of the log.

## What it returns or changes

The reply is the chosen file as text, whole up to 1 GB. The error of Python code is in `stdout`, near its end, with the traceback. `stderr` does not always repeat it. The error of a SQL cell is in `stderr`. The operation changes nothing.

## Who can call it and at what scope

The result is one log of one notebook. The caller must have read permission for the notebook. The required delegated scopes are Notebook.Read.All, Notebook.ReadWrite.All, Item.Read.All or Item.ReadWrite.All. Supported identities are user, service principal and managed identity.

## Limitations

A notebook in plain Python runs without Spark and has no driver log: the service answers 404, although its session has a `sparkApplicationId`. The error can then be read only if the code catches it and returns it with `notebookutils.notebook.exit`, whose value fabric/514 reads.

The log is that of the last attempt of the application. It holds whatever the code printed, which can include data.
