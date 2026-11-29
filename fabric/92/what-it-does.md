---
plane: Fabric
spotultra_id: "92"
operation_id: LongRunningOperations_GetOperationResult
capability: operations/operation/get-result
method: GET
path: /v1/operations/{operationId}/result
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 92 — LongRunningOperations_GetOperationResult

## Operation

GET `/v1/operations/{operationId}/result` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

When a Fabric write operation runs asynchronously, it returns a `202 Accepted` response with an `x-ms-operation-id` header rather than the finished output. Once that background operation's status has reached `Succeeded`, this operation fetches the actual output the operation produced — for example, the item record created by an asynchronous create call, or a payload fetched by an asynchronous get-definition call.

The caller supplies the `operationId` value taken from the `x-ms-operation-id` header of the response that started the operation. This operation is only meaningful once the operation has completed successfully; it retrieves the result, it does not report progress or status on its own.

## What it returns or changes

The response body is the raw result of the underlying long-running operation, returned as `application/json` or `application/octet-stream` depending on what that operation produces — the spec models this as an untyped `file` response rather than a single fixed schema. For example, after an asynchronous item-creation operation completes, the result body is the created item's record (its `id`, `type`, `displayName`, `description`, and `workspaceId`). This is a read-only operation: it changes no tenant state itself.

## Who can call it and at what scope

Access is not defined by this operation itself. The spec and documentation both state that permissions and required delegated scopes are the same as those required by the API that originally started the long-running operation whose result is being fetched. Supported identities are user, service principal, and managed identity.

## Limitations

A `429 Too Many Requests` response is returned if the service rate limit is exceeded, with a `Retry-After` header indicating how long to wait before retrying. The only other documented error is the generic `UnknownError`. No other rate limits, pagination, or preview/beta restrictions are stated.
