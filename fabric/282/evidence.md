---
plane: Fabric
spotultra_id: "282"
operation_id: Items_UpdateEventhouse
capability: eventhouse/eventhouse/update
method: PATCH
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 282 — Items_UpdateEventhouse

## Spec source

`tools/sources/authoring/eventhouse/actions/eventhouse.json` — the operation located by `"x-spotultra-spotultra-id": "282"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/eventhouse/actions/eventhouse.json` (spec record)

Updates the properties of the specified eventhouse. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the eventhouse. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}"]["patch"].description`)
Required Delegated Scopes: Eventhouse.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}"]["patch"].description`)
Common error codes: ItemNotFound - The requested item was not found; InvalidRequest - Invalid update request. (`paths["/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}"]["patch"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/eventhouse/items/update-eventhouse

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}`.
Request body: `displayName` (the eventhouse display name, which can contain alphanumeric characters, underscores, periods, and hyphens; special characters aren't supported) and `description` (max 256 characters) — both optional.
200 OK returns the updated `Eventhouse` object.
429 Too Many Requests is returned when the service rate limit is exceeded, with a `Retry-After` header.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `eventhouse.UpdateEventhouseRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `eventhouse/swagger.json` paths["/workspaces/{workspaceId}/eventhouses/{eventhouseId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
