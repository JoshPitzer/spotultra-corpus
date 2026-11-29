---
plane: Fabric
spotultra_id: "92"
operation_id: LongRunningOperations_GetOperationResult
capability: operations/operation/get-result
method: GET
path: /v1/operations/{operationId}/result
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 92 — LongRunningOperations_GetOperationResult

## Commonly confused with

### Fabric 91 — LongRunningOperations_GetOperationState

This sibling retrieves only the operation's current status (not started, running, succeeded, or failed) and progress, rather than the operation's actual output.

Choose Fabric 91 when: the goal is to check whether an operation has finished yet, see its progress percentage, or read failure details — before there's any result to fetch.
Choose this operation when: the operation's status has already been confirmed as `Succeeded` and the goal is to retrieve the actual result payload it produced.
