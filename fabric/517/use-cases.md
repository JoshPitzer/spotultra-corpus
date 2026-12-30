---
plane: Fabric
spotultra_id: "517"
operation_id: LivySessions_GetLivySession
capability: notebook/livy-sessions/get
method: GET
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/livySessions/{livyId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 517 — LivySessions_GetLivySession

## 1. Checking on a known notebook run

An engineer just submitted a notebook run and holds the returned `livyId`. They want to poll that exact session to see whether it has moved from `Not Started` or `InProgress` to `Succeeded` or `Failed`. Getting the session by its ID returns the current state directly, without listing every other session on the notebook.

## 2. Investigating why a specific run was cancelled

A support ticket references one particular notebook run that was cancelled. The investigator already has that run's `livyId` from a log or alert and needs its cancellation reason and timing. Getting that one session returns the `cancellationReason`, `state`, and duration fields for exactly that run.

## 3. Confirming the resource sizing of one run

A cost or performance review needs to confirm the driver and executor memory/core allocation that one specific, already-identified session used. Getting that session by ID returns its `driverMemory`, `driverCores`, `executorMemory`, `executorCores`, `numExecutors`, and dynamic-allocation settings directly.
