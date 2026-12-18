---
plane: Fabric
spotultra_id: "563"
operation_id: Items_UpdateReflex
capability: reflexes/reflex/update
method: PATCH
path: /v1/workspaces/{workspaceId}/reflexes/{reflexId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 563 — Items_UpdateReflex

## Spec source

`tools/sources/authoring/reflexes/actions/reflex.json` — the operation located by `"x-spotultra-spotultra-id": "563"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/reflexes/actions/reflex.json` (spec record)

Updates the properties of the specified Reflex. (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the reflex. (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}"]["patch"].description`)
Required Delegated Scopes: Reflex.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/reflexes/{reflexId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/reflex/items/update-reflex

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/reflexes/{reflexId}`, with required path parameters `workspaceId` and `reflexId`.
Request body (`UpdateReflexRequest`): `displayName` (optional string; must follow item-type naming rules) and `description` (optional string, maximum 256 characters). No other fields are accepted by this request body — the item's definition is not part of it.
200 response schema is `Reflex`, reflecting the updated properties.
The sample `PATCH /v1/workspaces/{workspaceId}/reflexes/{reflexId}` request sets both optional string members `displayName` and `description`; the sample 200 response echoes the updated `displayName` and `description` alongside the item's `type`, `workspaceId`, `id`, and `sensitivityLabel`.
429 response: the service rate limit was exceeded; `Retry-After` header included.
Other error codes: `ItemNotFound` — the requested item was not found; `InvalidRequest` — invalid update request.

## Note on scope of this update

The `UpdateReflexRequest` body accepts only `displayName` and `description`. The Reflex's definition (its data sources, rules, and actions) is a separate resource, read and written through the get-definition and update-definition operations, not through this operation's request body.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `reflex.UpdateReflexRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `reflex/swagger.json` paths["/workspaces/{workspaceId}/reflexes/{reflexId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
