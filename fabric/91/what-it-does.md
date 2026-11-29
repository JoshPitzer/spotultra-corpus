---
plane: Fabric
spotultra_id: "91"
operation_id: LongRunningOperations_GetOperationState
capability: operations/operation/get-state
method: GET
path: /v1/operations/{operationId}
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 91 — LongRunningOperations_GetOperationState

## Operation

GET `/v1/operations/{operationId}` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Many Fabric write operations (for example, creating an item, or requesting an item's definition) don't complete synchronously. Instead they return a `202 Accepted` response together with an `x-ms-operation-id` header identifying a long-running operation that continues in the background. This operation polls that background operation and reports its current state: whether it hasn't started, is still running, has succeeded, or has failed.

The caller supplies the `operationId` value taken from the `x-ms-operation-id` header of the response that started the operation. The check is a single point-in-time read of the operation's status record; it does not itself wait for the operation to finish and it does not fetch the operation's output.

Once the reported status is `Succeeded`, the actual result of the operation (for example, the created item, or a requested definition payload) is retrieved separately, not from this operation.

## What it returns or changes

The response is an `OperationState` object containing: `status` (one of `Undefined`, `NotStarted`, `Running`, `Succeeded`, or `Failed`; additional statuses may be added over time), `createdTimeUtc` and `lastUpdatedTimeUtc` timestamps, an optional `percentComplete` (0–100), and, when the operation failed, an `error` object describing the failure. The response also carries a `Location` header pointing at the URL to poll next (or the result URL once the operation has succeeded), a `Retry-After` header suggesting how long to wait before checking again, and the `x-ms-operation-id` header echoing the operation ID. This is a read-only operation: it changes no tenant state.

## Who can call it and at what scope

Access is not defined by this operation itself. The spec and documentation both state that permissions and required delegated scopes are the same as those required by the API that originally started the long-running operation being polled. Supported identities are user, service principal, and managed identity.

## Limitations

A `429 Too Many Requests` response is returned if the service rate limit is exceeded, with a `Retry-After` header indicating how long to wait before retrying. The only other documented error is the generic `UnknownError`. No other rate limits, pagination, or preview/beta restrictions are stated.
