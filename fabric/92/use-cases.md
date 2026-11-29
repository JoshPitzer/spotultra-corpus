---
plane: Fabric
spotultra_id: "92"
operation_id: LongRunningOperations_GetOperationResult
capability: operations/operation/get-result
method: GET
path: /v1/operations/{operationId}/result
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 92 — LongRunningOperations_GetOperationResult

## 1. Fetching the created item after an asynchronous create finished

A tool created a Fabric item and received a `202 Accepted` with an operation ID. After polling confirmed the operation reached `Succeeded`, the tool calls this operation to retrieve the actual created item record — its ID, display name, and other properties — rather than assuming what was created.

## 2. Retrieving a definition payload once background retrieval completes

A request to fetch an item's definition was processed asynchronously and returned an operation ID instead of the definition itself. Once the operation's state shows `Succeeded`, this operation is used to pull down the actual definition payload that was produced.

## 3. Completing an automated workflow that depends on an async operation's output

An automation script kicked off a long-running Fabric operation and needs its final output to feed into the next step. After confirming success via the operation's status, the script calls this operation to obtain the concrete result data to act on.
