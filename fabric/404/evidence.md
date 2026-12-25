---
plane: Fabric
spotultra_id: "404"
operation_id: Items_CreateKQLQueryset
capability: kql/kql-queryset/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlQuerysets
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 404 — Items_CreateKQLQueryset

## Spec source

`tools/sources/authoring/kql/actions/kql-queryset.json` — the operation located by `"x-spotultra-spotultra-id": "404"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-queryset.json` (spec record)

Permissions: the caller must have a contributor workspace role. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets"]["post"].description`)
Required Delegated Scopes: KQLQueryset.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets"]["post"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqlqueryset/items/create-kql-queryset

Creates a KQL queryset in the specified workspace. This API supports long running operations (LRO). To create a KQL queryset with definition, refer to the KQL queryset definition article.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlQuerysets`.
Request body fields: `displayName` (required) is the KQL queryset's display name and has to obey the naming rules for its item type; `description` is capped at 256 characters; `folderId`, when omitted or null, makes the workspace itself the queryset's folder; `definition` supplies the queryset's public definition; `sensitivityLabelSettings` configures the queryset's sensitivity label.
Responses: 201 Created returns the new `KQLQueryset` object; 202 Accepted indicates the creation is in progress and returns `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation.
429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header indicating how long to wait before retrying.
Other status codes: common error codes `InvalidItemType` (item type is invalid), `ItemDisplayNameAlreadyInUse` (item display name is already used), `CorruptedPayload` (the provided payload is corrupted), `WorkspaceItemsLimitExceeded` (workspace item limit exceeded).

## Upstream change

The spec copy was brought to `kqlQueryset/swagger.json` paths["/workspaces/{workspaceId}/kqlQuerysets"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[201].members[+logicalId]`

## Service behaviour

On 2026-12-25 (UTC), in a development tenant, this operation was sent with `definition.format` `JSON`. It was refused with 400 `InvalidDefinitionFormat`, and no item was left. With `definition.format` left out, creates succeeded.
