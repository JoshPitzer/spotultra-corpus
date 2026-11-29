---
plane: Fabric
spotultra_id: "91"
operation_id: LongRunningOperations_GetOperationState
capability: operations/operation/get-state
method: GET
path: /v1/operations/{operationId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 91 — LongRunningOperations_GetOperationState

## Use this when

- You started a Fabric action that returned a `202 Accepted` response with an `x-ms-operation-id` header, and you need to check whether it has finished yet.
- You want to know whether a background operation is still running, has succeeded, or has failed, without waiting indefinitely.
- You need the operation's progress, such as a percent-complete figure, while it's still running.
- You're implementing a polling loop and need the `Retry-After` value or `Location` header to decide when and where to check next.
- An operation appears to have failed and you need the `error` details attached to its current state.
- You want to confirm an operation has reached `Succeeded` before moving on to retrieve its actual result.
