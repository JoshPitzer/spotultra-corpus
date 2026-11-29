---
plane: Fabric
spotultra_id: "341"
operation_id: Items_GetGraphQuerySetDefinition
capability: graph/graph-queryset/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 341 — Items_GetGraphQuerySetDefinition

## Operation

POST `/v1/workspaces/{workspaceId}/graphQuerySets/{graphQuerySetId}/getDefinition` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the full public definition of a specific graph queryset — the actual query and graph content, not just its item-level metadata. The definition includes the graph instance the queryset points at and its array of saved queries, each with its display name, query mode, GQL text, and any diagram nodes and edges. When retrieving the definition, the item's sensitivity label is not included as part of the payload.

## What it returns or changes

It returns a GraphQuerySetDefinitionResponse containing a `definition` object: a `format` (currently JSON) and a `parts` array, where each part has a `path`, a base64-encoded `payload`, and a `payloadType`. The optional `format` query parameter lets the caller request the definition in a particular format. It changes nothing; it's a read of the full definition content.

## Who can call it and at what scope

Results are scoped to the caller and to the single graph queryset requested within its workspace, not tenant-wide. The caller must have *read and write* permissions for the workspace. The required delegated scope is Item.ReadWrite.All. Both a user and a service principal or managed identity can call this operation.

## Limitations

This API supports long-running operations: it can return the definition immediately (200) or accept the request and require polling (202) with Location, x-ms-operation-id, and Retry-After headers. If the service rate limit is exceeded, it returns a 429 response with a `Retry-After` header. The error code OperationNotSupportedForItem can be returned if the operation isn't supported for the requested item.
