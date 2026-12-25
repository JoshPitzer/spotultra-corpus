---
plane: Fabric
spotultra_id: "184"
operation_id: Items_CreateDataAgent
capability: agents/data-agent/create
method: POST
path: /v1/workspaces/{workspaceId}/dataAgents
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 184 — Items_CreateDataAgent

## Spec source

`tools/sources/authoring/agents/actions/data-agent.json` — the operation located by `"x-spotultra-spotultra-id": "184"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/agents/actions/data-agent.json` (spec record)

Permissions: the caller must have a *contributor* workspace role. (`paths["/v1/workspaces/{workspaceId}/dataAgents"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataAgents"]["post"].description`)
Limitations: "To create a DataAgent the workspace must be on a supported Fabric capacity." (`paths["/v1/workspaces/{workspaceId}/dataAgents"]["post"].description`)
Request body (`CreateDataAgentRequest`): `displayName` (required, string) — "The DataAgent display name. The display name must follow naming rules according to item type." (`definitions["dataAgent.CreateDataAgentRequest"].properties.displayName.description`); `description` (string, max length 256 characters); `folderId` (uuid) — "If not specified or null, the DataAgent is created with the workspace as its folder." (`definitions["dataAgent.CreateDataAgentRequest"].properties.folderId.description`); `definition` (`DataAgentPublicDefinition`, optional) — lets the DataAgent be created pre-populated with a public definition (a set of parts, e.g. `Files/Config/data_agent.json`, base64-encoded); `sensitivityLabelSettings` (optional) — sets a sensitivity label at creation time, with an apply strategy of `ApplyOrFail` (default) or `Ignore`.

### https://learn.microsoft.com/en-us/rest/api/fabric/dataagent/items/create-data-agent

Creates a DataAgent in the specified workspace. This API supports long running operations (LRO). To create a DataAgent with a public definition, refer to the DataAgent definition article.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataAgents`.
Responses: 201 Created returns the new `DataAgent` object; 202 Accepted indicates provisioning is still in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
Error codes: 429 rate limit; default errors `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, `WorkspaceItemsLimitExceeded`.

This documentation page's service segment (`dataagent`) and terminology (DataAgent, workspace role, Fabric capacity) match this operation's own item type.

## Upstream change

The spec copy was brought to `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`
- `response.variants[201].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[201].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[201].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[201].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[201].discriminators`

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`. With `definition.format` left out, the create succeeded.
