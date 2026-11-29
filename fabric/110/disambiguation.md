---
plane: Fabric
spotultra_id: "110"
operation_id: Workspaces_ListNetworkingCommunicationPolicies
capability: fabric-networking/communication-policies/list
method: GET
path: /v1/admin/workspaces/networking/communicationpolicies
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 110 — Workspaces_ListNetworkingCommunicationPolicies

## Commonly confused with

This operation has no sibling operations in the corpus. Its distinguishing character is worth stating plainly for search purposes: it is a tenant-wide, Fabric-administrator listing of network communication policy settings across every qualifying workspace, reached only through the admin surface — it is not scoped to a single workspace the caller happens to belong to, and it does not create, change, or remove any policy. Any request to inspect or change the communication policy of one specific, already-identified workspace, rather than to enumerate policies across the tenant, falls outside what this operation does.
