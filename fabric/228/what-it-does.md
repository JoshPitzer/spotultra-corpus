---
plane: Fabric
spotultra_id: "228"
operation_id: Workspaces_DeprovisionIdentity
capability: workspaces-folders/workspace-identity/deprovision
method: POST
path: /v1/workspaces/{workspaceId}/deprovisionIdentity
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 228 — Workspaces_DeprovisionIdentity

## Operation

POST `/v1/workspaces/{workspaceId}/deprovisionIdentity` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation removes the system-assigned managed identity from a specific, already-identified workspace. The caller supplies only the workspace ID in the path; no request body is needed. Once deprovisioned, the workspace no longer has its own application ID or service principal ID, so items inside it can no longer authenticate to external resources as the workspace itself.

This is a long-running operation: the service may complete the removal synchronously, or it may accept the request and process the deprovisioning asynchronously, requiring the caller to poll an operation-status endpoint until it finishes.

## What it returns or changes

On a synchronous 200 OK, the response has no body — the removal has already happened. On a 202 Accepted, the response carries a `Location` header (pointing at the operation-status resource), an `x-ms-operation-id` header, and a `Retry-After` header telling the caller how long to wait before checking status. Either way, the tenant-state change is the same: the workspace's identity (application ID and service principal ID) is removed and is no longer available for items in the workspace to authenticate with.

## Who can call it and at what scope

The effect is scoped to the single workspace named in the path; it removes the identity for that workspace only and does not affect any other workspace. Per the spec, the caller must have an admin role in the workspace. The required delegated scope is Workspace.ReadWrite.All. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; when exceeded, the response is 429 with a `Retry-After` header. As a long-running operation, a 202 response means the removal is not yet confirmed complete and must be tracked by polling the operation status. No pagination or preview/beta flag is stated for this operation. The documented error condition is UnknownError for unspecified failures.
