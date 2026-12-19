---
plane: Fabric
spotultra_id: "396"
operation_id: Items_UpdateKQLDatabase
capability: kql/kql-database/update
method: PATCH
path: /v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 396 — Items_UpdateKQLDatabase

## Spec source

`tools/sources/authoring/kql/actions/kql-database.json` — the operation located by `"x-spotultra-spotultra-id": "396"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/kql/actions/kql-database.json` (spec record)

Updates the properties of the specified KQL database. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the KQL database. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}"]["patch"].description`)
Required Delegated Scopes: KQLDatabase.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/kqldatabase/items/update-kql-database

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}`.
Request body (`UpdateKQLDatabaseRequest`): `displayName` — the KQL database display name, containing alphanumeric characters, underscores, periods, and hyphens only; `description` — maximum length 256 characters. Both are optional.
200 OK response returns the updated `KQLDatabase` object.
429 Too Many Requests returns a `Retry-After` header. Other status codes: common error codes `ItemNotFound` — the requested item was not found; `InvalidRequest` — invalid update request.

## Service behaviour

The upstream spec marks every request member optional and states no rule that a request must send
one. This operation itself was not sent an empty body. On 2026-12-17 (UTC), in a development
tenant, the AppBackend, DataBuildToolJob and EventSchemaSet updates (Fabric 151, 194 and 275),
which take the same optional `displayName` and `description`, were each sent with an empty body,
and each answered 400 with error code `InvalidInput` and the detail `InvalidParameter`:
`UpdateArtifactRequest should have at least one valid field to update`. That detail names Fabric's
shared item update request rather than one item type, so the spec copy gives `kqlDatabase.UpdateKQLDatabaseRequest`
`minProperties: 1` too, and the contract's body root carries `min_properties: 1`: a request must
send at least one of `displayName` and `description`.

## Upstream change

The spec copy was brought to `kqlDatabase/swagger.json` paths["/workspaces/{workspaceId}/kqlDatabases/{kqlDatabaseId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
