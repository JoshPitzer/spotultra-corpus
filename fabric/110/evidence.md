---
plane: Fabric
spotultra_id: "110"
operation_id: Workspaces_ListNetworkingCommunicationPolicies
capability: fabric-networking/communication-policies/list
method: GET
path: /v1/admin/workspaces/networking/communicationpolicies
host: api.fabric.microsoft.com
is_write: false
document: evidence
---

# Fabric 110 — Workspaces_ListNetworkingCommunicationPolicies

## Spec source

`tools/sources/authoring/fabric-networking/actions/communication-policies.json` — the operation located by `"x-spotultra-spotultra-id": "110"` on the Fabric plane.

## Documentation sources

### `tools/sources/authoring/fabric-networking/actions/communication-policies.json` (spec record)

"Returns network communication policy settings for list of workspaces enabled with either Inbound or Outbound Access Protection. This API supports pagination With the continuation token provided in the response, you can get the next set of records." (`paths["/v1/admin/workspaces/networking/communicationpolicies"]["get"].summary`, `paths["/v1/admin/workspaces/networking/communicationpolicies"]["get"].description`)
Permissions: "The caller must be a Fabric administrator or authenticate using a service principal." (`paths["/v1/admin/workspaces/networking/communicationpolicies"]["get"].description`)
Required Delegated Scopes: "Tenant.Read.All or Tenant.ReadWrite.All" (`paths["/v1/admin/workspaces/networking/communicationpolicies"]["get"].description`)
Common error codes: "InsufficientPrivileges - The caller doesn't have permissions to call the API." (`paths["/v1/admin/workspaces/networking/communicationpolicies"]["get"].responses.default.description`)

### https://learn.microsoft.com/en-us/rest/api/fabric/admin/workspaces/list-networking-communication-policies

Microsoft Entra supported identities: User — Yes; Service principal and Managed identities — Yes.
Interface: `GET https://api.fabric.microsoft.com/v1/admin/workspaces/networking/communicationpolicies`, with an optional `continuationToken` query parameter for paging.
Response 200 returns `NetworkCommunicationPolicies`, whose `value` array lists, per workspace, `workspaceId`, `inbound` (public access rules) and `outbound` (public access rules, cloud connection rules, gateway rules, and Git rules) — each rule carrying a default `Allow`/`Deny` action and any explicit allow-list entries — plus `continuationToken`/`continuationUri` for the next page.
