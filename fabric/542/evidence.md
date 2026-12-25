---
plane: Fabric
spotultra_id: "542"
operation_id: Items_CreateOrgAppAudience
capability: apps/org-app-audiences/create
method: POST
path: /v1/workspaces/{workspaceId}/orgAppAudiences
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 542 — Items_CreateOrgAppAudience

## Spec source

`tools/sources/authoring/apps/actions/org-app-audiences.json` — the operation located by `"x-spotultra-spotultra-id": "542"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/apps/actions/org-app-audiences.json` (spec record)

Permissions: the caller must have a contributor workspace role. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences"]["post"].description`)
Required Delegated Scopes: Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/orgAppAudiences"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/orgappaudience/items/create-org-app-audience

Creates an OrgAppAudience in the specified workspace. This API supports long running operations (LRO).
Limitations: to create an OrgAppAudience, the user must have the appropriate Microsoft Fabric license.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Request body (`CreateOrgAppAudienceRequest`): `displayName` (required, must follow item-type naming rules), `description` (optional, maximum 256 characters), `folderId` (optional; the workspace is used as the folder if not specified), `definition` (optional `OrgAppAudiencePublicDefinition` — parts with `path`, `payload`, `payloadType`), `sensitivityLabelSettings` (optional, with `labelId` and an apply strategy of `ApplyOrFail` or `Ignore`).
Responses: `201 Created` returns the created `OrgAppAudience` object; `202 Accepted` means provisioning is still in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 Too Many Requests returns a `Retry-After` header.
Other error codes: `InvalidItemType`, `ItemDisplayNameAlreadyInUse`, `CorruptedPayload`, `WorkspaceItemsLimitExceeded`.

## Request contract — the definition is mandatory, and the format is not dispatchable

**The item cannot be created from the request body alone.** A create without a definition — the
minimal body Microsoft's `Create Org App Audience` reference gives as its example — is refused
with `400 InvalidParentAppId` — "The ParentAppId is missing or empty". The service does not infer
the parent from workspace context, even when a parent Org App exists in the workspace. The
create-request schema lists no parent-app member at all, while the separate OrgAppAudience
definition article marks `parentAppId` **required** inside the `definition.json` content. The
request body and the definition article disagree, and the definition article is the one the
service enforces.

`body:definition` is therefore required on this create and `body:definition.parts` with it, and
`path`, `payload` and `payloadType` are required on every part. The value guidance directs the
caller to supply one `definition.json` part whose decoded JSON content carries the `parentAppId`
of an existing Org App, copied from a mapped earlier result, together with its
`elementReferences`. It never invents the parent item, the element references, the Base64 content
or a MIME type.

**The format member is not dispatchable.** Microsoft's spec once gave `body:definition.format` a
closed set naming exactly `OrgAppAudienceV1`, and Microsoft refused that value with
`400 InvalidDefinitionFormat`; the identical parts with the member omitted returned `200`.
Microsoft removed the value from `microsoft/fabric-rest-api-specs` in commit
`ebb8a1d53e27c70f4a3603f771425bcbeca1b0d2` (2026-07-14). At commit
`e2ebfafd2650b41017d85e5dbfa5cf15af96efd6`, `CreateOrgAppAudienceRequest.definition` refers to
`OrgAppAudiencePublicDefinition`, whose `format` (`orgAppAudience/definitions.json`) is a plain
string with no listed values. The member is absent from the request shape and is not replaced with
an open or guessed format.

First-party authority, retrieved 2026-08-26:
https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/orgappaudience-definition,
https://learn.microsoft.com/en-us/rest/api/fabric/orgappaudience/items/create-org-app-audience,
https://learn.microsoft.com/en-us/rest/api/fabric/orgappaudience/items/get-org-app-audience-definition.
They establish `definition.json`, `parentAppId`, `elementReferences` and the JSON
definition-part representation. **They do not establish `OrgAppAudienceV1` as a valid format
token**, which is consistent with the service refusing it.

A successful create can return `Succeeded` with no created id; the new audience is then found
through fabric/541. The sensitivity-label and folder members are as captured.

## Upstream change

The spec copy was brought to `orgAppAudience/swagger.json` paths["/workspaces/{workspaceId}/orgAppAudiences"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-24 (UTC), in a development tenant, an audience created without settings was accepted and stored with null settings, and its app then crashed on opening in the portal. With empty settings, Fabric stored the default values and the app opened.
