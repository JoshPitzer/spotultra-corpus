---
plane: Fabric
spotultra_id: "230"
operation_id: Items_CreateDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/create
method: POST
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 230 — Items_CreateDigitalTwinBuilderFlow

## Spec source

`tools/sources/authoring/ontologies/actions/digital-twin-builder-flow.json` — the operation located by `"x-spotultra-spotultra-id": "230"` on the Fabric plane. The spec's `parameters` array lists the `workspaceId` path parameter and a required `"in": "body"` parameter (`createDigitalTwinBuilderFlowRequest`) whose schema requires only `displayName`; `description`, `creationPayload`, `definition`, and `sensitivityLabelSettings` are optional.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/digital-twin-builder-flow.json` (spec record)

Creates a Digital Twin Builder Flow in the specified workspace. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows"]["post"].summary`)
Digital Twin Builder Flow item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows"]["post"].description`)
Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows"]["post"].description`)
Limitations: to create a Digital Twin Builder Flow the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows"]["post"].description`)
Common error codes: `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, `WorkspaceItemsLimitExceeded`. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows"]["post"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/digitaltwinbuilderflow/items/create-digital-twin-builder-flow

To create a Digital Twin Builder Flow with a public definition, see the digital-twin-builder-flow-definition article.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows`.
Request body: `displayName` (required — must follow item-type naming rules), `creationPayload` (the creation payload referencing an existing Digital Twin Builder item; it and `definition` are mutually exclusive, so a request supplies one or the other but never both), `definition` (the full public definition, supplied instead of `creationPayload`), `description` (optional, max 256 characters), `sensitivityLabelSettings` (optional).
`creationPayload.digitalTwinBuilderItemReference` is an `ItemReferenceById` identifying the Digital Twin Builder item (by `itemId` and `workspaceId`) the new flow is associated with.
Response `201 Created` returns the created `DigitalTwinBuilderFlow` object; `202 Accepted` indicates provisioning is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 response returns a `Retry-After` header.

## Derived builder reference

The creation payload uses the ById branch. The operation form lists the discriminator, but its ownership is derived. Supplying referenceType directly was refused before dispatch. Supplying the two IDs without that field succeeded, and the subsequent read returned the ById reference.

## Upstream change

The spec copy was brought to `digitalTwinBuilderFlow/swagger.json` paths["/workspaces/{workspaceId}/digitalTwinBuilderFlows"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, the create succeeded.

That a request takes at most one of `definition` and `creationPayload` is stated on Microsoft's create page (above); sending both was not tested. On 2026-12-25 (UTC), in a development tenant, a create with neither was refused with 400 `BadArtifactCreateRequest`, and one with only `creationPayload` succeeded. The contract therefore asks for exactly one.
