---
plane: Fabric
spotultra_id: "533"
operation_id: Items_UpdateOntologyDefinition
capability: ontologies/ontology/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 533 — Items_UpdateOntologyDefinition

## Spec source

`tools/sources/authoring/ontologies/actions/ontology.json` — the operation located by `"x-spotultra-spotultra-id": "533"` on the Fabric plane. `is_write` is `true`, consistent with both the method (`POST`, not `GET`) and the operation's own summary, "The update overrides the current definition." The spec's `updateOntologyDefinitionRequest` body schema (`ontology.UpdateOntologyDefinitionRequest`) requires `definition`.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/ontology.json` (spec record)

Updates the definition of a specified Ontology. The update overrides the current definition. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/updateDefinition"]["post"].summary`)
Ontology item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/updateDefinition"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/updateDefinition"]["post"].description`)
Updating the ontology definition does not affect its sensitivity label. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/updateDefinition"]["post"].description`)
Permissions: the caller must have *read and write* permissions for the ontology. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/ontology/items/update-ontology-definition

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/ontologies/{ontologyId}/updateDefinition`, with an optional `updateMetadata` query parameter.
`updateMetadata`: whether to update the item's metadata if it is provided in the `.platform` file as part of the definition. True - update the metadata if provided; False - do not update the metadata.
Request body (`UpdateOntologyDefinitionRequest`): `definition` (required `OntologyDefinition` — the full ontology public definition, made of `format` and a `parts` array).
Response `200 OK`: request completed successfully, with no described body.
Response `202 Accepted`: update definition is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `OperationNotSupportedForItem` — operation not supported for requested item; `CorruptedPayload` — the provided payload is corrupted.

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, this operation was sent with `definition.format` `TMDL`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, the update succeeded.

On 2026-12-25 (UTC), in a development tenant, it was sent with `definition.format` `JSON` and refused with 400 `InvalidDefinitionFormat`.
