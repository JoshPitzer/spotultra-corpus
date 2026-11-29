---
plane: Fabric
spotultra_id: "92"
operation_id: LongRunningOperations_GetOperationResult
capability: operations/operation/get-result
method: GET
path: /v1/operations/{operationId}/result
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 92 — LongRunningOperations_GetOperationResult

## Use this when

- A long-running Fabric operation you started has already reached `Succeeded`, and you need its actual output rather than another status check.
- You need the created item's details after an asynchronous create call returned a `202 Accepted` and finished in the background.
- You need the payload produced by an asynchronous definition-retrieval call once it has finished processing.
- You want the finished, final data from a background operation identified by its `x-ms-operation-id`, in whatever format that operation produces (JSON or a binary payload).
