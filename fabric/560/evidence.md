---
plane: Fabric
spotultra_id: "560"
operation_id: Items_CreateReflex
capability: reflexes/reflex/create
method: POST
path: /v1/workspaces/{workspaceId}/reflexes
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 560 — Items_CreateReflex

## Spec source

`tools/sources/authoring/reflexes/actions/reflex.json` — the operation located by `"x-spotultra-spotultra-id": "560"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/reflexes/actions/reflex.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/reflexes"]["post"].description`)
Required Delegated Scopes: Reflex.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/reflexes"]["post"].description`)
Limitations: to create a Reflex the workspace must be on a supported Fabric capacity. (`paths["/v1/workspaces/{workspaceId}/reflexes"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/reflex/items/create-reflex

Creates a Reflex in the specified workspace. This API supports long running operations (LRO).
To create reflex item with definition, refer to the Reflex definition article.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/reflexes`.
Request body (`CreateReflexRequest`): `displayName` (required string; must follow item-type naming rules), `description` (optional string, maximum 256 characters), `folderId` (optional uuid; if not specified the workspace is used as the folder), `definition` (optional `ReflexDefinition`), `sensitivityLabelSettings` (optional `SensitivityLabelSettings`).
201 response: `Reflex` object — successfully created synchronously.
202 response: request accepted, reflex provisioning in progress; headers `Location` (operation status URL), `x-ms-operation-id` (uuid), `Retry-After` (seconds).
Sample request: a body with only the required string `displayName` and the optional string `description`; sample 201 response includes the created item's `displayName`, `description`, `type` (`Reflex`), `workspaceId`, `id`, and `sensitivityLabel`.
A Reflex can also be created with a `definition` payload directly (parts such as `ReflexEntities.json` and `.platform`, each with a `path`, base64 `payload`, and `payloadType`).
429 response: the service rate limit was exceeded; `Retry-After` header included.
Other error codes: `InvalidItemType` — item type is invalid; `ItemDisplayNameAlreadyInUse` — item display name is already used; `CorruptedPayload` — the provided payload is corrupted; `WorkspaceItemsLimitExceeded` — workspace item limit exceeded.

### https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-introduction

Fabric Activator (Data Activator) is a no-code event detection engine that transforms data streams into automated actions, triggering actions such as emails, Teams messages, or Power Automate flows when defined conditions are detected.
A reflex holds all the information necessary to connect to data, monitor for conditions, and act — the item type this create operation provisions.

## Upstream change

The spec copy was brought to `reflex/swagger.json` paths["/workspaces/{workspaceId}/reflexes"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, this operation was sent with `definition.format` `json`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, the create succeeded.
