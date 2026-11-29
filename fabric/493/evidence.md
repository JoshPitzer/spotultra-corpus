---
plane: Fabric
spotultra_id: "493"
operation_id: Items_UpdateMountedDataFactory
capability: data-factory/mounted-data-factory/update
method: PATCH
path: /v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 493 — Items_UpdateMountedDataFactory

## Spec source

`tools/sources/authoring/data-factory/actions/mounted-data-factory.json` — the operation located by `"x-spotultra-spotultra-id": "493"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/mounted-data-factory.json` (spec record)

Updates the properties of the specified mounted data factory. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}"]["patch"].summary`)
Permissions: the caller must have read and write permissions for the mounted data factory. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}"]["patch"].description`)
Required Delegated Scopes: MountedDataFactory.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mounteddatafactory/items/update-mounted-data-factory

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}`.
Request body: `displayName` (optional) — must follow item-type naming rules; `description` (optional) — up to 256 characters.
Response 200 OK returns the updated `MountedDataFactory` object.
Response 429 Too Many Requests indicates the rate limit was exceeded, with a `Retry-After` header.
Other status codes return common error codes: `ItemNotFound` — the requested item was not found; `InvalidRequest` — invalid update request.
Sample request shows updating both `displayName` and `description` in one call.

## Upstream change

The spec copy was brought to `mountedDataFactory/swagger.json` paths["/workspaces/{workspaceId}/mountedDataFactories/{mountedDataFactoryId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
