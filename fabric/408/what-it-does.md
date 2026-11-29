---
plane: Fabric
spotultra_id: "408"
operation_id: Items_GetKQLQuerysetDefinition
capability: kql/kql-queryset/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 408 — Items_GetKQLQuerysetDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation retrieves the full public definition of a single, already-identified KQL queryset — the underlying content that the workspace item properties alone don't carry, such as its saved query tabs, the data sources those tabs point at, and its `.platform` metadata file. The optional `format` parameter selects the definition format to return. Retrieving a definition can be a longer operation, so this call supports Fabric's long-running-operation pattern: it may return the definition immediately or accept the request and continue in the background.

## What it returns or changes

On immediate success, the response returns a definition object containing a list of definition parts; each part has a path (for example the queryset's JSON file or its `.platform` file), a base64-encoded payload, and a payload type. When the retrieval is accepted for background processing instead, the response carries a `Location` header, an `x-ms-operation-id`, and a `Retry-After` header so the caller can track the operation to completion. Nothing about the KQL queryset itself is changed by this call.

## Who can call it and at what scope

The result is scoped to the single KQL queryset identified in the request, not tenant-wide. The caller must have read and write permissions for that KQL queryset. The caller needs the delegated scope KQLQueryset.ReadWrite.All or Item.ReadWrite.All. Supported identities are a user, a service principal, or a managed identity.

## Limitations

The operation is subject to Fabric's service rate limit; when exceeded, a 429 response is returned with a `Retry-After` header indicating how many seconds to wait before retrying. The documented error code `OperationNotSupportedForItem` is returned when the operation isn't supported for the requested item.
