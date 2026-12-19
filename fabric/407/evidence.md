---
plane: Fabric
spotultra_id: "407"
operation_id: Items_UpdateKQLQueryset
capability: kql/kql-queryset/update
method: PATCH
path: /v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 407 — Items_UpdateKQLQueryset

## Spec source

`tools/sources/authoring/kql/actions/kql-queryset.json` — the operation located by `"x-spotultra-spotultra-id": "407"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-queryset.json` (spec record)

Updates the properties of the specified KQL queryset. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}"]["patch"].summary`)
Permissions: the caller must have read and write permissions for the KQL queryset. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}"]["patch"].description`)
Required Delegated Scopes: KQLQueryset.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqlqueryset/items/update-kql-queryset

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}`.
Request body fields: `displayName` — the KQL queryset display name, must follow naming rules according to item type; `description` — maximum length 256 characters.
Response: 200 OK returns the updated `KQLQueryset` object.
429 Too Many Requests: the service rate limit was exceeded; the server returns a `Retry-After` header indicating how long to wait before retrying.
Other status codes: common error codes `ItemNotFound` (the requested item was not found), `InvalidRequest` (invalid update request).

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `kqlQueryset.UpdateKQLQuerysetRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `kqlQueryset/swagger.json` paths["/workspaces/{workspaceId}/kqlQuerysets/{kqlQuerysetId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
