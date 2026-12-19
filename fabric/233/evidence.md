---
plane: Fabric
spotultra_id: "233"
operation_id: Items_UpdateDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/update
method: PATCH
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 233 — Items_UpdateDigitalTwinBuilderFlow

## Spec source

`tools/sources/authoring/ontologies/actions/digital-twin-builder-flow.json` — the operation located by `"x-spotultra-spotultra-id": "233"` on the Fabric plane. The spec's `parameters` array lists the `workspaceId` and `digitalTwinBuilderFlowId` path parameters and a required `"in": "body"` parameter (`updateDigitalTwinBuilderFlowRequest`) whose schema (`digitalTwinBuilderFlow.UpdateDigitalTwinBuilderFlowRequest`) has no required fields and exposes exactly two optional properties: `displayName` and `description`. There is no field in this request schema that touches the flow's definition — that is a separate resource covered by ids 234/235.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/digital-twin-builder-flow.json` (spec record)

Updates the properties of the specified Digital Twin Builder Flow. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"]["patch"].summary`)
Digital Twin Builder Flow item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"]["patch"].description`)
Permissions: the caller must have *read and write* permissions for the digital twin builder flow. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"]["patch"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/digitaltwinbuilderflow/items/update-digital-twin-builder-flow

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}`.
Request body: `displayName` (optional — must follow item-type naming rules) and `description` (optional, max 256 characters). No other fields are accepted; the flow's pipeline definition is not part of this request.
Response `200 OK` returns the updated `DigitalTwinBuilderFlow` object.
429 response returns a `Retry-After` header.
Common error codes: `ItemNotFound`, `InvalidRequest` — Invalid update request.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `digitalTwinBuilderFlow.UpdateDigitalTwinBuilderFlowRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `digitalTwinBuilderFlow/swagger.json` paths["/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
