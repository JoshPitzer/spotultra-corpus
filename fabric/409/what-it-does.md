---
plane: Fabric
spotultra_id: "409"
operation_id: Items_UpdateKQLQuerysetDefinition
capability: kql/kql-queryset/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 409 — Items_UpdateKQLQuerysetDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}/updateDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation overrides the full public definition of a single, already-identified KQL queryset — replacing its saved query tabs and data source configuration wholesale with the definition supplied in the request. It does not touch the item's display name or description directly, unless the caller opts in via `updateMetadata`. Because overriding a definition can take time, this call supports Fabric's long-running-operation pattern: it may complete immediately or be accepted and continue in the background.

## What it returns or changes

The tenant-side change is that the KQL queryset's stored definition — its query tabs and the data sources they reference — is replaced by the `definition` supplied in the request body, made up of one or more definition parts, each with a path, a base64-encoded payload, and a payload type. On immediate success, the response is a 200 OK with no body. When the update is accepted for background processing instead, the response carries a `Location` header, an `x-ms-operation-id`, and a `Retry-After` header so the caller can track the operation to completion. The optional `updateMetadata` parameter changes whether a `.platform` file included in the definition also updates the item's metadata (such as display name and description) as part of the same call.

## Who can call it and at what scope

The effect is scoped to the single KQL queryset identified in the request, within the specified workspace, not tenant-wide. The caller must have read and write permissions for that KQL queryset. The caller needs the delegated scope KQLQueryset.ReadWrite.All or Item.ReadWrite.All. Supported identities are a user, a service principal, or a managed identity.

## Limitations

The operation is subject to Fabric's service rate limit; when exceeded, a 429 response is returned with a `Retry-After` header indicating how many seconds to wait before retrying. Documented error codes include `OperationNotSupportedForItem` (the operation isn't supported for the requested item) and `CorruptedPayload` (the provided payload is corrupted).
