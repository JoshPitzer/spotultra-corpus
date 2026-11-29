---
plane: Fabric
spotultra_id: "91"
operation_id: LongRunningOperations_GetOperationState
capability: operations/operation/get-state
method: GET
path: /v1/operations/{operationId}
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 91 — LongRunningOperations_GetOperationState

## Commonly confused with

### Fabric 92 — LongRunningOperations_GetOperationResult

This sibling retrieves the final result payload of a completed long-running operation (for example, the created item or a requested definition), rather than the operation's current status.

Choose Fabric 92 when: the operation's status has already been confirmed as `Succeeded` and the goal is to fetch the actual output the operation produced.
Choose this operation when: the goal is to check whether an operation has started, is still running, has succeeded, or has failed — including its progress percentage or failure details — before deciding whether to fetch a result at all.
