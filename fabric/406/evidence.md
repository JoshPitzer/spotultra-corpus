---
plane: Fabric
spotultra_id: "406"
operation_id: Items_GetKQLQueryset
capability: kql/kql-queryset/get
method: GET
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 406 — Items_GetKQLQueryset

## Spec source

`tools/sources/authoring/kql/actions/kql-queryset.json` — the operation located by `"x-spotultra-spotultra-id": "406"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-queryset.json` (spec record)

Returns properties of the specified KQL queryset. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}"]["get"].summary`)
Required Delegated Scopes: KQLQueryset.Read.All or KQLQueryset.ReadWrite.All or Item.Read.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}"]["get"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqlqueryset/items/get-kql-queryset

Permissions: the caller must have read permissions for the KQL queryset.
Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}`.
Response `KQLQueryset` fields: `id`, `displayName`, `description`, `type`, `workspaceId`, `folderId`, `tags`, `defaultIdentity`, `sensitivityLabel`.
429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header indicating how long to wait before retrying.
Other status codes: common error code `ItemNotFound` — the requested item was not found.

## Upstream change

The spec copy was brought to `kqlQueryset/swagger.json` paths["/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}"].get in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
