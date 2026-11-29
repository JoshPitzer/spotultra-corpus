---
plane: Fabric
spotultra_id: "172"
operation_id: Items_GetCopyJobDefinition
capability: data-factory/copy-job/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 172 — Items_GetCopyJobDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full public definition of a specific CopyJob item — the underlying content that describes what the copy job actually does, rather than its display name or description. It is issued as a POST because retrieving the definition is a long running operation (LRO): the service may return the definition immediately or accept the request and process it asynchronously.

The definition is returned as a set of parts, each with a path, a payload, and a payload type (currently InlineBase64), matching the structure documented for the CopyJob public definition. An optional format query parameter lets the caller request the definition in a specific format. Notably, when retrieving a CopyJob's public definition through this operation, the sensitivity label is not included as part of the returned definition.

## What it returns or changes

On a synchronous 200 response, the operation returns a CopyJobDefinitionResponse containing a single definition object. That definition holds an optional format string and a parts array, where each part has a path (e.g. "copyjob-content.json" or ".platform"), a base64-encoded payload, and a payloadType. On a 202 response, the request has been accepted and is still in progress; the response includes a Location header pointing to the operation status, an x-ms-operation-id, and a Retry-After header indicating how long to wait before checking again. This operation does not change any tenant state — it only reads and returns the item's definition content.

## Who can call it and at what scope

This operation is scoped to the single CopyJob item identified in the path, within its workspace — it is not tenant-wide. The caller must have read and write permissions for the copy job whose definition is being retrieved. It supports both user identities and service principal / managed identities.

## Limitations

This is a long running operation: a call may return 202 Accepted with the definition retrieval still in progress, requiring the caller to poll the operation status. If the operation is not supported for the requested item, the request fails with OperationNotSupportedForItem. If the service rate limit is exceeded, the request fails with 429 Too Many Requests and a Retry-After header indicating how long to wait before retrying. The sensitivity label is never included as part of the definition returned by this operation.
