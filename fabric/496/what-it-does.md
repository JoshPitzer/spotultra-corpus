---
plane: Fabric
spotultra_id: "496"
operation_id: Workspaces_GetNetworkCommunicationPolicy
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 496 — Workspaces_GetNetworkCommunicationPolicy

## Operation

GET `/v1/workspaces/{workspaceId}/networking/communicationPolicy` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the current networking communication policy for one Fabric workspace, identified by its workspace ID. The policy is the top-level setting that controls whether the workspace accepts inbound connections from public networks and whether it permits outbound connections to public networks.

The response reports two independent default actions — one for inbound, one for outbound — each set to either `Allow` or `Deny`. These default actions are the workspace's baseline network posture: the more specific rule sets (inbound Azure resource rules, inbound firewall rules, outbound cloud connection rules, outbound gateway rules, outbound Git policy) are only enforced once the corresponding side of this policy is set to `Deny`.

Reading this policy is the recommended first step before changing it: the write counterpart to this operation overwrites the entire policy, so callers read the current policy first and submit the full object back.

## What it returns or changes

The response body is a `WorkspaceNetworkingCommunicationPolicy` object with two properties: `inbound.publicAccessRules.defaultAction` and `outbound.publicAccessRules.defaultAction`, each either `Allow` or `Deny`. The response also carries an `ETag` header identifying the current version of the policy, for use in a later conditional update.

## Who can call it and at what scope

Results are scoped to the single workspace identified by the `workspaceId` path parameter — not tenant-wide. The caller must hold *viewer* or higher role in that workspace, with delegated scope `Workspace.Read.All` or `Workspace.ReadWrite.All`. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; if exceeded, it returns HTTP 429 with a `Retry-After` header stating how many seconds to wait before retrying. No preview flag, pagination, or plan restriction is stated for this operation.
