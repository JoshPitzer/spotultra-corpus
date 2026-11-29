---
plane: Fabric
spotultra_id: "234"
operation_id: Items_GetDigitalTwinBuilderFlowDefinition
capability: ontologies/digital-twin-builder-flow/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 234 — Items_GetDigitalTwinBuilderFlowDefinition

## Spec source

`tools/sources/authoring/ontologies/actions/digital-twin-builder-flow.json` — the operation located by `"x-spotultra-spotultra-id": "234"` on the Fabric plane. The spec's `parameters` array lists the `workspaceId` and `digitalTwinBuilderFlowId` path parameters and an optional `format` query parameter — there is no `"in": "body"` parameter, so this operation takes no request body. The spec marks the operation `"x-ms-fabric-sdk-long-running-operation": true` and uses HTTP `POST` even though it only reads the definition; this repository's convention for Fabric `getDefinition`-style action endpoints (confirmed against sibling operations such as `Items_GetSQLDatabaseDefinition`, `Items_GetSemanticModelDefinition`, `Items_GetReportDefinition`, `Items_GetReflexDefinition`, and `Items_GetNotebookDefinition` already authored elsewhere in this inventory) records `is_write: false` for this action-shaped, POST-verbed retrieval, since it returns the current definition without modifying anything.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/digital-twin-builder-flow.json` (spec record)

Returns the specified Digital Twin Builder Flow public definition. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/getDefinition"]["post"].summary`)
Digital Twin Builder Flow item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/getDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the digital twin builder flow. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/digitaltwinbuilderflow/items/get-digital-twin-builder-flow-definition

When you get a Digital Twin Builder Flow's public definition, the sensitivity label is not part of the definition.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}/getDefinition`, with an optional `format` query parameter (the format of the public definition).
The documented request has no request body — only path parameters and the optional `format` query parameter.
Response `200 OK` returns a `DigitalTwinBuilderFlowDefinitionResponse` containing a `definition` (`DigitalTwinBuilderFlowPublicDefinition`, made of a `format` and a `parts` array, each part carrying `path`, `payload`, and `payloadType`).
`202 Accepted` indicates retrieving the definition is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 response returns a `Retry-After` header.
Common error code: `OperationNotSupportedForItem` — Operation not supported for requested item.

## Effect — non-mutating POST

This operation is a definition retrieval: it returns the definition the item already holds, and
no request member it accepts changes stored state. Its POST verb, and any long-running-operation
lifecycle it uses to deliver that answer, do not make it a write.

The captured source therefore declares `x-spotultra-effect: "read"` on this operation and the
contract carries top-level `effect: "read"`, exactly as the two inherited controls fabric/14 and
fabric/464 already do. The classification is declared per operation from that operation's own
evidence; it is never inferred from the HTTP method, and no other POST is reclassified by it.

Nothing else about this operation changes. The method, path, host, execution identity, request
members, response variants, lifecycle and pagination are all exactly as they were.
