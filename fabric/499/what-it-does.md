---
plane: Fabric
spotultra_id: "499"
operation_id: Workspaces_SetInboundAzureResourceRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 499 — Workspaces_SetInboundAzureResourceRules

## Operation

PUT `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation sets the inbound Azure resource instance rules for one Fabric workspace, letting a workspace administrator define which specific Azure resource instances — such as a SQL Server or a Storage Account, each identified by its full Azure Resource Manager (ARM) resource ID — are allowed to reach the workspace. The call replaces the entire rule list with the array supplied in the request body; it is not an incremental add or remove.

Microsoft's documentation notes this API is part of a Preview release and is provided for evaluation and development purposes only.

## What it returns or changes

The request body is a `rules` array; each entry has a `displayName` (a user-facing label) and a `resourceId` (the full ARM resource ID of the allowed Azure resource instance). Submitting the call overwrites the workspace's complete inbound Azure resource instance allow list with this array. On success it returns HTTP 200 with no response body.

## Who can call it and at what scope

Effects are scoped to the single workspace identified by the `workspaceId` path parameter — not tenant-wide. The caller must hold *admin* workspace role, with delegated scope `Workspace.ReadWrite.All`. Both user identities and service principal / managed identities are supported.

## Limitations

This API is part of a Preview release and is provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use. The service also enforces a rate limit; if exceeded, it returns HTTP 429 with a `Retry-After` header stating how many seconds to wait before retrying.
