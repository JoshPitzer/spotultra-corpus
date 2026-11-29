---
plane: Fabric
spotultra_id: "557"
operation_id: Workspaces_ProvisionIdentity
capability: workspaces-folders/workspace-identity/provision
method: POST
path: /v1/workspaces/{workspaceId}/provisionIdentity
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 557 — Workspaces_ProvisionIdentity

## Operation

POST `/v1/workspaces/{workspaceId}/provisionIdentity` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation creates a system-assigned managed identity for a specific, already-identified workspace. The caller supplies only the workspace ID in the path; no request body is needed. Once provisioned, the workspace identity is an Entra identity — with its own application ID and service principal ID — that items inside the workspace, such as Dataflows Gen2, can use to authenticate to external data sources on the workspace's own behalf, rather than relying on a person's or another service principal's credentials.

This is a long-running operation: the service may complete the provisioning synchronously and return the identity immediately, or it may accept the request and provision the identity asynchronously, requiring the caller to poll an operation-status endpoint until it finishes.

## What it returns or changes

On a synchronous 200 OK, the response body is a `WorkspaceIdentity` object with two read-only fields: `applicationId` and `servicePrincipalId`, both UUIDs identifying the newly created identity. On a 202 Accepted, no identity is returned yet; the response instead carries a `Location` header (pointing at the operation-status resource), an `x-ms-operation-id` header, and a `Retry-After` header telling the caller how long to wait before checking status. Either way, the tenant-state change is the same: the workspace now has a provisioned identity where it previously had none.

## Who can call it and at what scope

The effect is scoped to the single workspace named in the path; it provisions an identity for that workspace only and does not affect any other workspace. Per the spec, the caller must have an admin role in the workspace. The required delegated scope is Workspace.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, the response is 429 with a `Retry-After` header. As a long-running operation, a 202 response means the identity is not yet available and must be retrieved by polling the operation status. No pagination or preview/beta flag is stated for this operation. The documented error condition is UnknownError for unspecified failures.
