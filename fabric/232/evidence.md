---
plane: Fabric
spotultra_id: "232"
operation_id: Items_GetDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/get
method: GET
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 232 — Items_GetDigitalTwinBuilderFlow

## Spec source

`tools/sources/authoring/ontologies/actions/digital-twin-builder-flow.json` — the operation located by `"x-spotultra-spotultra-id": "232"` on the Fabric plane. The spec's `parameters` array lists only the `workspaceId` and `digitalTwinBuilderFlowId` path parameters — there is no `"in": "body"` parameter, so this operation takes no request body.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/digital-twin-builder-flow.json` (spec record)

Returns properties of the specified Digital Twin Builder Flow. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"]["get"].summary`)
Digital Twin Builder Flow item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"]["get"].description`)
Permissions: the caller must have *read* permissions for the digital twin builder flow. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"]["get"].description`)
Required Delegated Scopes: Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/digitaltwinbuilderflow/items/get-digital-twin-builder-flow

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}`.
Response `200 OK` returns a `DigitalTwinBuilderFlow` object with `id`, `displayName`, `description`, `type` ("DigitalTwinBuilderFlow"), `workspaceId`, `properties.digitalTwinBuilderItemReference` (the parent Digital Twin Builder item, by ID or by variable), and `sensitivityLabel`.
429 response returns a `Retry-After` header.
Common error code: `ItemNotFound` — The requested item was not found.

## Upstream change

The spec copy was brought to `digitalTwinBuilderFlow/swagger.json` paths["/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
