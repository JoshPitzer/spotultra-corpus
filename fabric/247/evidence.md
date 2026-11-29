---
plane: Fabric
spotultra_id: "247"
operation_id: Items_UpdateEnvironment
capability: spark/environment/update
method: PATCH
path: /v1/workspaces/{workspaceId}/environments/{environmentId}
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 247 — Items_UpdateEnvironment

## Spec source

`tools/sources/authoring/spark/actions/environment.json` — the operation located by `"x-spotultra-spotultra-id": "247"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/spark/actions/environment.json` (spec record)

Updates the properties of the specified environment. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}"]["patch"].summary`)
Permissions: the caller must have *read and write* permissions for the environment. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}"]["patch"].description`)
Required Delegated Scopes: Environment.ReadWrite.All or Item.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/environments/{environmentId}"]["patch"].description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/environment/items/update-environment

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `PATCH https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/environments/{environmentId}`.
Path parameters: `workspaceId`, `environmentId`.
Request body (`UpdateEnvironmentRequest`): `displayName` (string), `description` (string, maximum length 256 characters). Both fields are optional in the request schema.
Response `200 OK` returns the updated `Environment` object.
429 response returns a `Retry-After` header indicating how long to wait before retrying.
Common error codes: `ItemNotFound` — The requested item was not found; `InvalidRequest` — Invalid update request.

## Upstream change

The spec copy was brought to `environment/swagger.json` paths["/workspaces/{workspaceId}/environments/{environmentId}"].patch in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+logicalId]`
