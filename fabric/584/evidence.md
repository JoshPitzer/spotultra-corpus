---
plane: Fabric
spotultra_id: "584"
operation_id: Items_UpdateSemanticModel
capability: semantic-models/semantic-model/update
method: PATCH
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 584 — Items_UpdateSemanticModel

## Spec source

`tools/sources/authoring/semantic-models/actions/semantic-model.json` — the operation located by `"x-spotultra-spotultra-id": "584"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/semantic-models/actions/semantic-model.json` (spec record)

Updates the properties of the specified semantic model. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the semantic model. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}"]["patch"].description`)
Required Delegated Scopes: SemanticModel.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/semanticmodel/items/update-semantic-model

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}`.
Request body (`UpdateSemanticModelRequest`) accepts exactly two optional fields: `description` (max 256 characters) and `displayName` (must follow item-type naming rules). No other fields — including the model's internal definition or connection bindings — are part of this request body.
Response: 200 OK returns the updated `SemanticModel` object.
Documented error codes: `ItemNotFound`, `InvalidRequest` (invalid update request).
429 Too Many Requests returns a `Retry-After` header.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `semanticModel.UpdateSemanticModelRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `semanticModel/swagger.json` paths["/workspaces/{workspaceId}/semanticModels/{semanticModelId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
