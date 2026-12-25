---
plane: Fabric
spotultra_id: "547"
operation_id: Items_UpdateOrgAppAudienceDefinition
capability: apps/org-app-audiences/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 547 — Items_UpdateOrgAppAudienceDefinition

## Spec source

`tools/sources/authoring/apps/actions/org-app-audiences.json` — the operation located by `"x-spotultra-spotultra-id": "547"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/org-app-audiences.json` (spec record)

Permissions: the caller must have read and write permissions for the OrgAppAudience. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/updateDefinition"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/updateDefinition"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/orgappaudience/items/update-org-app-audience-definition

Overrides the definition for the specified OrgAppAudience. This API supports long running operations (LRO). Updating the OrgAppAudience's definition does not affect its sensitivity label.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
URI parameters: `workspaceId` and `orgAppAudienceId` (required path parameters); `updateMetadata` (optional query parameter — when true and a `.platform` file is included in the definition, the item's metadata is updated from that file).
Request body (`UpdateOrgAppAudienceDefinitionRequest`): a required `definition` (`OrgAppAudiencePublicDefinition`) made up of `parts`, each with a `path`, base64 `payload`, and `payloadType`.
Responses: `200 OK` with no body means the update completed; `202 Accepted` means the update is still in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 Too Many Requests returns a `Retry-After` header.
Other error codes: `OperationNotSupportedForItem` — operation not supported for the requested item; `CorruptedPayload` — the provided payload is corrupted.

## Request contract — the definition format is not dispatchable

This operation's request `definition` has the same `OrgAppAudiencePublicDefinition` shape as
fabric/542's create request. Microsoft's spec once gave that definition's `format` a closed set
naming only `OrgAppAudienceV1`, and gave fabric/546's `query:format` the same single value.
Microsoft refused that value with `400 InvalidDefinitionFormat` as `body:definition.format` on
fabric/542 and as `query:format` on fabric/546, while the identical requests with the member
omitted succeeded. Microsoft removed the value from `microsoft/fabric-rest-api-specs` in commit
`ebb8a1d53e27c70f4a3603f771425bcbeca1b0d2` (2026-07-14). At commit
`e2ebfafd2650b41017d85e5dbfa5cf15af96efd6`, `UpdateOrgAppAudienceDefinitionRequest.definition`
refers to `OrgAppAudiencePublicDefinition`, whose `format` (`orgAppAudience/definitions.json`) is
a plain string with no listed values. This operation's `body:definition.format` is declared the
same way as fabric/542's.

`body:definition.format` is absent from this operation's request shape, its contract and its value
directory, and is not replaced with an open or guessed token. Microsoft's public OrgAppAudience
definition article
(https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/orgappaudience-definition,
retrieved 2026-08-26) names no format string, only that the item's definition is JSON.

The `definition.parts` item members are **not** required here. That requirement is declared on the
create operation fabric/542, where the service enforces the parent-app content, and it is not
generalized to this update.

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, an update without settings was accepted and set the stored settings to null. An app that had an audience with null settings crashed on opening in the portal (created that way with fabric/542), and one opened again after its audiences were updated with empty settings.
