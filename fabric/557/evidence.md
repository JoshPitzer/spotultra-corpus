---
plane: Fabric
spotultra_id: "557"
operation_id: Workspaces_ProvisionIdentity
capability: workspaces-folders/workspace-identity/provision
method: POST
path: /v1/workspaces/{workspaceId}/provisionIdentity
host: api.fabric.microsoft.com
is_write: true
document: evidence
---

# Fabric 557 — Workspaces_ProvisionIdentity

## Spec source

`tools/sources/authoring/workspaces-folders/actions/workspace-identity.json` — the operation located by `"x-spotultra-spotultra-id": "557"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/workspaces-folders/actions/workspace-identity.json` (spec record)

Summary: "Provision a workspace identity for a workspace. This API supports long running operations (LRO)." (`paths["/v1/workspaces/{workspaceId}/provisionIdentity"]["post"].summary`, `paths["/v1/workspaces/{workspaceId}/provisionIdentity"]["post"].description`)
Permissions: the caller must have an *admin* role in the workspace. (`paths["/v1/workspaces/{workspaceId}/provisionIdentity"]["post"].description`)
Required Delegated Scopes: Workspace.ReadWrite.All. (`paths["/v1/workspaces/{workspaceId}/provisionIdentity"]["post"].description`)
Responses: 200 OK returns a `WorkspaceIdentity` object ("Successfully provisioned"); 202 Accepted ("Request accepted, identity provisioning in progress" (`paths["/v1/workspaces/{workspaceId}/provisionIdentity"]["post"].responses["202"].description`)) with `Location`, `x-ms-operation-id`, and `Retry-After` headers for tracking the long-running operation; 429 Too Many Requests with a `Retry-After` header; other status codes carry the common error code UnknownError.

### https://learn.microsoft.com/en-us/rest/api/fabric/core/workspaces/provision-identity

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `POST https://api.fabric.microsoft.com/v1/workspaces/{workspaceId}/provisionIdentity`.
URI parameter: `workspaceId` (path, required, string uuid) — the ID of the workspace. No request body is defined.
`WorkspaceIdentity` object fields: `applicationId` (string uuid, read-only) and `servicePrincipalId` (string uuid, read-only).
Sample 200 response: an object with the always-present uuid strings `applicationId` and `servicePrincipalId`. Sample 202 response headers show a `Location` pointing at `/v1/operations/{operationId}` and a `Retry-After` header.

## Notes

Although the operation can return a synchronous 200, it is a write: it creates a new workspace identity (application ID and service principal ID) as tenant-side state. It is also a long-running operation, so a 202 response requires polling the operation status via the `Location`/`x-ms-operation-id` before the created identity is available.

## Upstream change

The spec copy was brought to `platform/swagger.json` paths["/workspaces/{workspaceId}/provisionIdentity"].post in https://github.com/microsoft/fabric-rest-api-specs.git at commit `3f8600f9cbe3105b91015db31a6cd96915eeebd4`, committed 2026-11-10 by tools/update-operations.

Contract members and keys that changed (+ added, - removed):

- `response.variants[200].members[+identityReference.referenceType]`
- `response.variants[200].members[+identityReference.itemId]`
- `response.variants[200].members[+identityReference.workspaceId]`
- `response.variants[200].members[+identityReference.variableReference]`
- `response.variants[200].discriminators`
