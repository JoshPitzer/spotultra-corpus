---
plane: Fabric
spotultra_id: "91"
operation_id: LongRunningOperations_GetOperationState
capability: operations/operation/get-state
method: GET
path: /v1/operations/{operationId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 91 — LongRunningOperations_GetOperationState

## 1. Polling after an item was requested to be created

A tool just called a Fabric API to create an item and got back a `202 Accepted` with an `x-ms-operation-id` header instead of an immediate result. Rather than guessing when the item is ready, the tool repeatedly checks the operation's state using this operation until it reports `Succeeded` or `Failed`.

## 2. Showing progress during a long-running definition fetch

A user is waiting on a request that fetches an item's definition, which the service is processing asynchronously. Checking the operation's state gives the current `percentComplete` and status, so the user can see that the request is progressing rather than assuming it's stuck.

## 3. Diagnosing why an asynchronous operation didn't complete

An automated pipeline kicked off a long-running Fabric operation and it never produced a result. Checking the operation's state reveals a `Failed` status along with the attached `error` details, telling the operator what went wrong without needing to guess.
