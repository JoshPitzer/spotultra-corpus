---
plane: Fabric
spotultra_id: "244"
operation_id: Items_CreateEnvironment
capability: spark/environment/create
method: POST
path: /v1/workspaces/{workspaceId}/environments
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 244 — Items_CreateEnvironment

## Spec source

`tools/sources/authoring/spark/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "244"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/environment.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/environments"]["post"].description`)
Required Delegated Scopes: Environment.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments"]["post"].description`)
Limitations: to create an environment, the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/environments"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/items/create-environment

Creates an environment in the specified workspace. This API supports long running operations (LRO).
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments`.
Request body (`CreateEnvironmentRequest`): `displayName` (required), `description` (max length 256 characters), `folderId` (if not specified or null, the environment is created with the workspace as its folder), `definition` (an `EnvironmentDefinition` of parts), `sensitivityLabelSettings`.
Responses: `201 Created` returns the created `Environment` object. `202 Accepted` indicates the environment provisioning is in progress, with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `InvalidItemType` — Item type is invalid; `ItemDisplayNameAlreadyInUse` — Item display name is already used; `CorruptedPayload` — The provided payload is corrupted; `WorkspaceItemsLimitExceeded` — Workspace item limit exceeded.

## Upstream change

The spec copy was brought to `environment/swagger.json` paths["/workspaces/{workspaceId}/environments"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, a notebook ran on an environment created with libraries and settings and not yet published: none of them were in effect. After a publish the same notebook had them.

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON` and a name not in use. It was refused with 400 `InvalidDefinitionFormat`, and no environment was left. With `definition.format` left out, a create succeeded.
