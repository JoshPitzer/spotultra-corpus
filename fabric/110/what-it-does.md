---
plane: Fabric
spotultra_id: "110"
operation_id: Workspaces_ListNetworkingCommunicationPolicies
capability: fabric-networking/communication-policies/list
method: GET
path: /v1/admin/workspaces/networking/communicationpolicies
host: api.fabric.microsoft.com
is_write: false
document: what-it-does
---

# Fabric 110 — Workspaces_ListNetworkingCommunicationPolicies

## Operation

GET `/v1/admin/workspaces/networking/communicationpolicies` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation returns the network communication policy settings for every workspace in the tenant that has either Inbound or Outbound Access Protection enabled. A network communication policy controls whether a workspace can be reached from, or can reach out to, public networks, specific cloud connections, gateways, or Git — and whether that access defaults to allowed or denied. Rather than checking one workspace at a time, this operation surfaces the full tenant-wide set of workspaces that have these protections configured, along with each workspace's specific rules.

The response supports pagination through a continuation token, so an administrator retrieving policies across many workspaces works through the result set page by page.

## What it returns or changes

The response is a `NetworkCommunicationPolicies` object whose `value` array lists, per workspace, the `workspaceId` and its `inbound` and `outbound` policy details. Inbound details cover the public access rules governing connections into the workspace. Outbound details cover public access rules, cloud connection rules (per connection type, with allowed endpoints or allowed workspaces), gateway rules (allowed gateway ids), and Git access rules — each with a default `Allow` or `Deny` action. When more results remain, the response also carries a `continuationToken` and `continuationUri`. This is a read-only operation: it changes nothing in the tenant.

## Who can call it and at what scope

This is a tenant-wide administrative listing, not scoped to a single workspace the caller happens to belong to: it returns the communication policy settings for every qualifying workspace across the tenant. The caller must be a Fabric administrator, or authenticate using a service principal, and must hold the delegated scope `Tenant.Read.All` or `Tenant.ReadWrite.All`. Both users and service principals or managed identities are supported callers.

## Limitations

The response is paginated; a caller must follow the continuation token to retrieve all workspaces' policies when there are more than fit on one page. No other rate limit or plan restriction is stated beyond the standard `429` rate-limit response with a `Retry-After` header.
