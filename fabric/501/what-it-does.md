---
plane: Fabric
spotultra_id: "501"
operation_id: Workspaces_SetFirewallRules
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 501 — Workspaces_SetFirewallRules

## Operation

PUT `/v1/workspaces/{workspaceId}/networking/communicationPolicy/inbound/firewall` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation sets the IP firewall rules for one Fabric workspace, letting a workspace administrator control which IP addresses, IP ranges, or CIDR blocks are allowed to connect to the workspace. The call overwrites the entire firewall rule list with the array supplied in the request body, so the documentation instructs callers to read the current rules first and submit the complete set back.

These firewall rules take effect only when the workspace's overall network communication policy has its inbound default action set to Deny; if inbound public access is not otherwise blocked on the workspace, calls to it are not restricted by this rule list.

## What it returns or changes

The request body is a `rules` array; each entry has a `displayName` and a `value` — a single IP address, an IP range, or a CIDR IP address. Up to 256 rules can be specified per workspace. Submitting the call replaces the workspace's complete IP firewall configuration. On success it returns HTTP 200 with no response content and a new `ETag` header for use in a subsequent conditional update.

## Who can call it and at what scope

Effects are scoped to the single workspace identified by the `workspaceId` path parameter — not tenant-wide. The caller must hold *admin* workspace role, with delegated scope `Workspace.ReadWrite.All`. Both user identities and service principal / managed identities are supported.

## Limitations

This API is part of a Preview release and is provided for evaluation and development purposes only; it may change based on feedback and is not recommended for production use. Firewall rules have no effect unless the workspace's inbound default action is Deny. A maximum of 256 rules can be specified per workspace. The service also enforces a rate limit; if exceeded, it returns HTTP 429 with a `Retry-After` header stating how many seconds to wait before retrying.
