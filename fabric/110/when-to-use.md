---
plane: Fabric
spotultra_id: "110"
operation_id: Workspaces_ListNetworkingCommunicationPolicies
capability: fabric-networking/communication-policies/list
method: GET
path: /v1/admin/workspaces/networking/communicationpolicies
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 110 — Workspaces_ListNetworkingCommunicationPolicies

## Use this when

- You're a Fabric administrator and want to see every workspace across the tenant that has inbound or outbound network access protection enabled.
- You need to audit which workspaces currently deny public network access by default and which ones allow it.
- You want to review the outbound cloud connection rules — such as which SQL, lakehouse, or other connection types are allowed or blocked — across the tenant's protected workspaces.
- You're checking which gateways are permitted for outbound access across the workspaces that restrict it.
- You want to confirm which workspaces have Git access rules configured as part of their outbound policy.
- You're compiling a tenant-wide network security review and need the full set of workspace communication policies, working through pages if the tenant has many protected workspaces.
