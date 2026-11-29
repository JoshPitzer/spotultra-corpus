---
plane: Fabric
spotultra_id: "500"
operation_id: Workspaces_GetFirewallRules
capability: fabric-networking/communication-policy/get
method: GET
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 500 — Workspaces_GetFirewallRules

## Operation

GET `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the IP firewall rules configured for one Fabric workspace's inbound access protection. Each rule names a single IP address, an IP address range, or a CIDR block that is permitted to reach the workspace. The operation is designed to help a workspace administrator view the effective firewall configuration currently in place.

These firewall rules are only enforced when the workspace's overall network communication policy has its inbound default action set to Deny; if inbound public access is not blocked at the workspace level, calls to the workspace are not restricted by this rule list.

## What it returns or changes

The response body is an `InboundFirewallConfiguration` object containing a `rules` array. Each entry has a `displayName` and a `value` — a single IP address, an IP range, or a CIDR IP address. A maximum of 256 rules can be specified per workspace. The response also carries an `ETag` header for use in a later conditional update of the firewall rules.

## Who can call it and at what scope

Results are scoped to the single workspace identified by the `workspaceId` path parameter — not tenant-wide. The caller must hold *viewer* or higher role in that workspace, with delegated scope `Workspace.Read.All` or `Workspace.ReadWrite.All`. Both user identities and service principal / managed identities are supported.

## Limitations

This API is part of a Preview release and is provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use. The service also enforces a rate limit; if exceeded, it returns HTTP 429 with a `Retry-After` header stating how many seconds to wait before retrying. Up to 256 firewall rules can exist per workspace.
