---
plane: Fabric
spotultra_id: "528"
operation_id: Items_CreateOntology
capability: ontologies/ontology/create
method: POST
path: /v1/workspaces/{workspaceId}/ontologies
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 528 — Items_CreateOntology

## Spec source

`tools/sources/authoring/ontologies/actions/ontology.json` — the operation located by `"x-spotultra-spotultra-id": "528"` on the Fabric plane. The spec's `createOntologyRequest` body schema (`ontology.CreateOntologyRequest`) requires only `displayName`; `description`, `definition`, and `sensitivityLabelSettings` are all optional.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/ontology.json` (spec record)

Creates an Ontology in the specified workspace. (`paths["/v1/workspaces/{workspaceId}/ontologies"]["post"].summary`)
Ontology item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/ontologies"]["post"].description`)
This API supports long running operations (LRO). (`paths["/v1/workspaces/{workspaceId}/ontologies"]["post"].description`)
Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/ontologies"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/ontologies"]["post"].description`)
Limitations: to create an ontology the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/ontologies"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/ontology/items/create-ontology

To create an ontology with a definition, refer to the Ontology definition article.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/ontologies`.
Request body (`CreateOntologyRequest`): `displayName` (required — must start with a letter, contain only numbers, letters, or `_`, and be less than 100 characters), `description` (optional, maximum 256 characters), `definition` (optional `OntologyDefinition`), `sensitivityLabelSettings` (optional).
The documentation gives two worked examples: one supplying only `displayName` and `description` with no `definition`, and one supplying a full `definition` with entity-type parts — confirming both empty-shell creation and upfront full-definition creation are supported.
Response `201 Created` returns the created `Ontology` object.
Response `202 Accepted` indicates the ontology's provisioning is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `InvalidItemType` — item type is invalid; `ItemDisplayNameAlreadyInUse` — item display name is already used; `CorruptedPayload` — the provided payload is corrupted; `WorkspaceItemsLimitExceeded` — workspace item limit exceeded.

## Upstream change

The spec copy was brought to `ontology/swagger.json` paths["/workspaces/{workspaceId}/ontologies"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+properties.generation]`
- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, this operation was sent with `definition.format` `TMDL` and `JSON`. Each was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, the create succeeded.

A create with a space in `displayName` was refused on 2026-12-25 (UTC) with 400 `InvalidInput`; the message calls the name invalid for the item type and does not state the rule. The contract takes the rule of the spec copy. Only the space was tested.
