---
plane: Fabric
spotultra_id: "50"
operation_id: Domains_AssignDomainWorkspacesByPrincipals
capability: domains/domain-workspaces/assign-by-principals
method: POST
path: /v1/admin/domains/{domainId}/assignWorkspacesByPrincipals
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 50 — Domains_AssignDomainWorkspacesByPrincipals

## Use this when

- You want every workspace that a particular person or team administers to land in one domain, without listing the workspace IDs.
- A department's workspaces are scattered and known only by who administers them, not by their IDs.
- A security group or service principal is used consistently to administer a set of workspaces, and all of those workspaces should be governed under one domain.
- You want domain assignment to automatically track "everything this admin owns" rather than a fixed list of workspace IDs.
- You're onboarding a whole organization's workspaces into a domain by naming the entire tenant as the principal.
