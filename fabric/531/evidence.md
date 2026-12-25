---
plane: Fabric
spotultra_id: "531"
operation_id: Items_UpdateOntology
capability: ontologies/ontology/update
method: PATCH
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 531 — Items_UpdateOntology

## Spec source

`tools/sources/authoring/ontologies/actions/ontology.json` — the operation located by `"x-spotultra-spotultra-id": "531"` on the Fabric plane. The spec's `updateOntologyRequest` body schema (`ontology.UpdateOntologyRequest`) has exactly two optional fields, `displayName` and `description` — it carries no `definition` field, so this operation covers only the ontology's basic metadata, never its definition content.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/ontology.json` (spec record)

Updates the properties of the specified Ontology. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}"]["patch"].summary`)
Ontology item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}"]["patch"].description`)
Permissions: the caller must have *read and write* permissions for the ontology. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}"]["patch"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/ontologies/{ontologyId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/ontology/items/update-ontology

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/ontologies/{ontologyId}`.
Request body (`UpdateOntologyRequest`): `displayName` (optional — must follow naming rules according to item type) and `description` (optional, maximum 256 characters). No other fields are documented for this request body.
Response `200 OK` returns the updated `Ontology` object.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `ItemNotFound` — the requested item was not found; `InvalidRequest` — invalid update request.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `ontology.UpdateOntologyRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

On 2026-12-25 (UTC), in a development tenant, a rename to a name with a space was refused with 400 `InvalidInput`; the message calls the name invalid for the item type. The spec copy states the rule only for the create (`fabric/528`): a letter first, then letters, numbers or underscores, fewer than 100 characters. The contract takes that rule here too. Only the space was tested.

## Upstream change

The spec copy was brought to `ontology/swagger.json` paths["/workspaces/{workspaceId}/ontologies/{ontologyId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+properties.generation]`
- `response.variants[200].members[+logicalId]`
