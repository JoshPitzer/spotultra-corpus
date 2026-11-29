---
plane: Fabric
spotultra_id: "492"
operation_id: Items_GetMountedDataFactory
capability: data-factory/mounted-data-factory/get
method: GET
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 492 — Items_GetMountedDataFactory

## Spec source

`tools/sources/authoring/data-factory/actions/mounted-data-factory.json` — the operation located by `"x-spotultra-spotultra-id": "492"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/mounted-data-factory.json` (spec record)

Returns properties of the specified mounted data factory. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}"]["get"].summary`)
Permissions: the caller must have read permissions for the mounted data factory. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}"]["get"].description`)
Required Delegated Scopes: MountedDataFactory.Read.All or MountedDataFactory.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mounteddatafactory/items/get-mounted-data-factory

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}`.
Response 200 OK returns a `MountedDataFactory` object with fields `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, and `sensitivityLabel`.
Response 429 Too Many Requests indicates the rate limit was exceeded, with a `Retry-After` header.
Other status codes return common error codes: `ItemNotFound` — the requested item was not found.

## Upstream change

The spec copy was brought to `mountedDataFactory/swagger.json` paths["/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
