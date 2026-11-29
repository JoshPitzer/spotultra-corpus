---
plane: Fabric
spotultra_id: "229"
operation_id: Items_ListDigitalTwinBuilderFlows
capability: ontologies/digital-twin-builder-flow/list
method: GET
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 229 — Items_ListDigitalTwinBuilderFlows

## Spec source

`tools/sources/authoring/ontologies/actions/digital-twin-builder-flow.json` — the operation located by `"x-spotultra-spotultra-id": "229"` on the Fabric plane. The spec's `parameters` array lists only the `workspaceId` path parameter and the optional `recursive`, `rootFolderId`, and `continuationToken` query parameters — there is no `"in": "body"` parameter, so this operation takes no request body.

## Documentation sources

### `tools/sources/authoring/ontologies/actions/digital-twin-builder-flow.json` (spec record)

Returns a list of Digital Twin Builder Flows from the specified workspace. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows"]["get"].summary`)
Digital Twin Builder Flow item is currently in Preview. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows"]["get"].description`)
This API supports pagination. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows"]["get"].description`)
Permissions: the caller must have a *viewer* workspace role. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows"]["get"].description`)
Required Delegated Scopes: Workspace.Read.All or Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows"]["get"].description`)
`continuationToken`: a token for retrieving the next page of results. (`paths["/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows"]["get"].parameters[3].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/digitaltwinbuilderflow/items/list-digital-twin-builder-flows

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/digitalTwinBuilderFlows`, with optional `recursive`, `rootFolderId`, and `continuationToken` query parameters.
`recursive`: lists items in a folder and its nested folders (true, the default) or just the folder itself (false).
`rootFolderId`: filters items to a specific root folder; if omitted, the workspace is the root folder.
Response `200 OK` returns a `DigitalTwinBuilderFlows` object containing a `value` array of `DigitalTwinBuilderFlow` objects, each with `id`, `displayName`, `description`, `type` ("DigitalTwinBuilderFlow"), `workspaceId`, `properties.digitalTwinBuilderItemReference` (a reference, by ID or by variable, to the parent Digital Twin Builder item), and `sensitivityLabel`; the list response also carries `continuationToken`/`continuationUri` for paging.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error code: `InvalidItemType` — Invalid item type.

## Upstream change

The spec copy was brought to `digitalTwinBuilderFlow/swagger.json` paths["/workspaces/{workspaceId}/digitalTwinBuilderFlows"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[value].items.members[+logicalId]`
