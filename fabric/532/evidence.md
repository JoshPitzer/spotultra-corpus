---
plane: Fabric
spotultra_id: "532"
operation_id: Items_GetOntologyDefinition
capability: ontologies/ontology/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 532 — Items_GetOntologyDefinition

## Spec source

`tools/sources/authoring/ontologies/actions/ontology.json` — the operation located by `"x-spotultra-spotultra-id": "532"` on the Fabric plane. The spec's `parameters` array for this operation lists only the `workspaceId` path parameter, the `ontologyId` path parameter, and an optional `format` query parameter — there is no `"in": "body"` parameter, so no request body is required. The spec marks the operation `"x-ms-fabric-sdk-long-running-operation": true` and uses HTTP `POST` even though it only reads the definition; this repository's convention for Fabric `getDefinition`-style action endpoints (confirmed against sibling operations such as `Items_GetSQLDatabaseDefinition`, `Items_GetSemanticModelDefinition`, `Items_GetReportDefinition`, `Items_GetReflexDefinition`, `Items_GetNotebookDefinition`, `Items_GetDigitalTwinBuilderFlowDefinition`, and `Items_GetDigitalTwinBuilderDefinition` already authored elsewhere in this inventory) records `is_write: false` for this action-shaped, POST-verbed retrieval, since it returns the current definition without modifying anything.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/ontology.json` (spec record)

Returns the specified Ontology public definition. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/getDefinition"]["post"].summary`)
Ontology item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/getDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/getDefinition"]["post"].description`)
When you get an ontology public definition, the sensitivity label is not a part of the definition. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/getDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the ontology. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/getDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/getDefinition"]["post"].description`)
Limitations: this API is blocked for an ontology with an encrypted sensitivity label. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/getDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/ontology/items/get-ontology-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/getDefinition`, with an optional `format` query parameter (the format of the Ontology public definition).
The documented request has no request body — only path parameters (`workspaceId`, `ontologyId`) and the optional `format` query parameter.
Response `200 OK` returns an `OntologyDefinitionResponse` containing a `definition` (`OntologyDefinition` with `format` and a `parts` array of `path`, `payload`, `payloadType`), matching the spec's `x-ms-fabric-sdk-long-running-operation: true` and 202 response.
`202 Accepted` indicates retrieving the definition is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `OperationNotSupportedForItem` — operation not supported for requested item.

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
