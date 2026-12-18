---
plane: Fabric
spotultra_id: "187"
operation_id: Items_UpdateDataAgent
capability: agents/data-agent/update
method: PATCH
path: /v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 187 — Items_UpdateDataAgent

## Spec source

`tools/sources/authoring/agents/actions/data-agent.json` — the operation located by `"x-spotultra-spotultra-id": "187"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/agents/actions/data-agent.json` (spec record)

Updates the properties of the specified DataAgent. (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the DataAgent. (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}"]["patch"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}"]["patch"].description`)
Request body (`UpdateDataAgentRequest`): `displayName` (string) — "The DataAgent display name. The display name must follow naming rules according to item type." (`definitions["dataAgent.CreateDataAgentRequest"].properties.displayName.description`); `description` (string, max length 256 characters). Both fields are optional in the request body itself, consistent with a partial update.

### https://learn.microsoft.com/en-us/rest/api/fabric/dataagent/items/update-data-agent

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/dataAgents/{dataAgentId}`.
Response (200 OK): the updated `DataAgent` object.
Error codes: 429 rate limit; default errors `ItemNotFound - The requested item was not found.` and `InvalidRequest - Invalid update request.`

This documentation page's service segment (`dataagent`) and terminology (DataAgent) match this operation's own item type.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `dataAgent.UpdateDataAgentRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `dataAgent/swagger.json` paths["/workspaces/{workspaceId}/dataAgents/{dataAgentId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
- `response.variants[200].members[+defaultIdentity.groupDetails.groupType]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalDetails.aadAppId]`
- `response.variants[200].members[+defaultIdentity.servicePrincipalProfileDetails.parentPrincipal]`
- `response.variants[200].members[+defaultIdentity.userDetails.userPrincipalName]`
- `response.variants[200].discriminators`
