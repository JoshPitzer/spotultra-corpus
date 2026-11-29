---
plane: Fabric
spotultra_id: "498"
operation_id: Workspaces_GetInboundAzureResourceRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 498 — Workspaces_GetInboundAzureResourceRules

## Operation

GET `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/azureResources` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the inbound Azure resource instance rules configured for one Fabric workspace. These rules list the specific Azure resource instances — for example a SQL Server or a Storage Account, each identified by its full Azure Resource Manager (ARM) resource ID — that are permitted to reach the workspace from Azure. The operation is designed to let a workspace administrator view the effective set of trusted Azure resource instances currently in the allow list.

This is a distinct, more granular rule set than the workspace's overall network communication policy: it lists individually named resource instances rather than a blanket allow/deny default. Microsoft's documentation notes this API is part of a Preview release.

## What it returns or changes

The response body is a `WorkspaceInboundAzureResourceRules` object containing a `rules` array. Each entry carries a `displayName` (a user-facing label for the rule) and a `resourceId` (the full ARM resource ID of the allowed Azure resource instance, in the form `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}/providers/{resourceProviderNamespace}/{resourceType}/{resourceName}`).

## Who can call it and at what scope

Results are scoped to the single workspace identified by the `workspaceId` path parameter — not tenant-wide. The caller must hold *viewer* or higher role in that workspace, with delegated scope `Workspace.Read.All` or `Workspace.ReadWrite.All`. Both user identities and service principal / managed identities are supported.

## Limitations

This API is part of a Preview release and is provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use. The service also enforces a rate limit; if exceeded, it returns HTTP 429 with a `Retry-After` header stating how many seconds to wait before retrying. No pagination is stated.
