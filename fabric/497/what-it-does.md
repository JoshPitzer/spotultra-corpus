---
plane: Fabric
spotultra_id: "497"
operation_id: Workspaces_SetNetworkCommunicationPolicy
capability: fabric-networking/communication-policy/set
method: PUT
path: /v1/workspaces/{workspaceId}/networking/communicationPolicy
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 497 — Workspaces_SetNetworkCommunicationPolicy

## Operation

PUT `/v1/workspaces/{workspaceId}/networking/communicationPolicy` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

This operation sets the networking communication policy for one Fabric workspace, identified by its workspace ID. It changes the workspace's top-level default actions for inbound and outbound public network access — the baseline setting that more specific rule sets (inbound Azure resource rules, inbound firewall rules, outbound cloud connection rules, outbound gateway rules, outbound Git policy) are only enforced against once the corresponding side of this policy is set to `Deny`.

The call uses PUT semantics and overwrites the entire policy. If only part of the policy is supplied, the remaining settings revert to their defaults rather than staying at their prior values, so the documentation instructs callers to read the current policy first and submit the full object back. If `defaultAction` is left out of either the inbound or outbound section of the request body, it defaults to `Allow`, which can unintentionally open network access that the caller did not intend to open.

An optional `If-Match` header lets the caller supply the ETag obtained from a prior read, so the update only succeeds if the policy has not changed since it was read.

## What it returns or changes

The call changes the workspace's `inbound.publicAccessRules.defaultAction` and `outbound.publicAccessRules.defaultAction`, each set to `Allow` or `Deny`. On success it returns HTTP 200 with a new `ETag` header and no response body.

## Who can call it and at what scope

Effects are scoped to the single workspace identified by the `workspaceId` path parameter — not tenant-wide. The caller must hold *admin* workspace role, with delegated scope `Workspace.ReadWrite.All`. Both user identities and service principal / managed identities are supported.

## Limitations

The service enforces a rate limit; if exceeded, it returns HTTP 429 with a `Retry-After` header stating how many seconds to wait before retrying. No preview flag, pagination, or plan restriction is stated for this operation. Omitting `defaultAction` from either section silently defaults to `Allow`.
