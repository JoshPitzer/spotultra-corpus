---
plane: Fabric
spotultra_id: "494"
operation_id: Items_GetMountedDataFactoryDefinition
capability: data-factory/mounted-data-factory/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 494 — Items_GetMountedDataFactoryDefinition

## Spec source

`tools/sources/authoring/data-factory/actions/mounted-data-factory.json` — the operation located by `"x-spotultra-spotultra-id": "494"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/mounted-data-factory.json` (spec record)

When you get a MountedDataFactory's public definition, the sensitivity label is not a part of the definition. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/getDefinition"]["post"].description`)
Permissions: the caller must have read and write permissions for the mounted data factory. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/getDefinition"]["post"].description`)
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes. (No "Required Delegated Scopes" (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories"]["get"].description`) section is listed on this page.)

### https://learn.microsoft.com/en-us/rest/api/fabric/mounteddatafactory/items/get-mounted-data-factory-definition

Returns the specified mounted data factory public definition. This API supports long running operations (LRO).
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}/getDefinition`, with an optional `format` query parameter (the format of the public definition).
Response 200 OK returns a `MountedDataFactoryDefinitionResponse` object containing `definition` (a `MountedDataFactoryDefinition` with `format` and `parts`, each part having `path`, `payload`, and `payloadType`). Response 202 Accepted indicates retrieving the definition is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers to track the long-running operation.
Response 429 Too Many Requests indicates the rate limit was exceeded, with a `Retry-After` header.
Other status codes return common error codes: `OperationNotSupportedForItem` — operation not supported for requested item.
The sample response's `definition.parts` include the `mountedDataFactory-content.json` part, whose `payload` (`payloadType` `InlineBase64`) decodes to a JSON object holding `dataFactoryResourceId`, the Azure Resource Manager ID of the mounted Azure Data Factory.

### https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/mounted-data-factory-definition

Describes the definition structure returned by this operation.
Definition parts: `mountedDataFactory-content.json` (required) — describes the content of the payload, containing `dataFactoryResourceId`, the resource ID for the Azure Data Factory being mounted (built from `subscriptionId`, `resourceGroup`, and `factoryName`); `.platform` (optional) — describes common details of the item.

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

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, this operation was sent with `format` `MountedDataFactoryV1`. It was refused with 400 `InvalidDefinitionFormat`. With `format` left out, the definition was returned.
