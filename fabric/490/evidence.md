---
plane: Fabric
spotultra_id: "490"
operation_id: Items_CreateMountedDataFactory
capability: data-factory/mounted-data-factory/create
method: POST
path: /v1/workspaces/{workspaceId}/mountedDataFactories
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 490 — Items_CreateMountedDataFactory

## Spec source

`tools/sources/authoring/data-factory/actions/mounted-data-factory.json` — the operation located by `"x-spotultra-spotultra-id": "490"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/data-factory/actions/mounted-data-factory.json` (spec record)

Permissions: the caller must have a contributor workspace role. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories"]["post"].description`)
Required Delegated Scopes: MountedDataFactory.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories"]["post"].description`)
Limitations: to create a MountedDataFactory, the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/mountedDataFactories"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/mounteddatafactory/items/create-mounted-data-factory

Creates a mounted data factory in the specified workspace. This API supports long running operations (LRO).
To create a MountedDataFactory with a public definition, refer to the MountedDataFactory item definition article.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/mountedDataFactories`.
Request body: `displayName` (required) — the display name, must follow item-type naming rules; `definition` (optional) — the MountedDataFactory public definition; `description` (optional) — up to 256 characters; `folderId` (optional) — if omitted or null, the item is created with the workspace as its folder; `sensitivityLabelSettings` (optional).
Response 201 Created returns the created `MountedDataFactory` object. Response 202 Accepted indicates provisioning is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers to track the long-running operation.
Response 429 Too Many Requests indicates the rate limit was exceeded, with a `Retry-After` header.
Other status codes return common error codes: `InvalidItemType` — item type is invalid; `ItemDisplayNameAlreadyInUse` — item display name is already used; `CorruptedPayload` — the provided payload is corrupted; `WorkspaceItemsLimitExceeded` — workspace item limit exceeded.

### https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/mounted-data-factory-definition

Explains how a Mounted Data Factory item's definition is laid out; the create request carries that definition in its `definition` field.
Definition parts: `mountedDataFactory-content.json` (required) — describes the content of the payload; `.platform` (optional) — describes common details of the item.
`ContentDetails` has a single field, `dataFactoryResourceId` (string), the resource ID for the Azure Data Factory being mounted, built from `subscriptionId`, `resourceGroup`, and `factoryName`.

## Create request validation

The published request schema lists the definition as optional. In a live create, a display name alone returned HTTP 400 RequestValidationFailed because the factory reference was missing. The create contract therefore requires a nonempty parts array. The service validates the decoded resource reference. The separate get and update contracts retain their own requirements.

## Upstream change

The spec copy was brought to `mountedDataFactory/swagger.json` paths["/workspaces/{workspaceId}/mountedDataFactories"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-23 (UTC), in a development tenant, this operation was sent with `definition.format` `MountedDataFactoryV1`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, the create succeeded.
