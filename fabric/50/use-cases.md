---
plane: Fabric
spotultra_id: "50"
operation_id: Domains_AssignDomainWorkspacesByPrincipals
capability: domains/domain-workspaces/assign-by-principals
method: POST
path: /v1/admin/domains/{domainId}/assignWorkspacesByPrincipals
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 50 — Domains_AssignDomainWorkspacesByPrincipals

## 1. Bringing a department head's workspaces under one domain

A department head administers a dozen workspaces, but nobody has the full list of workspace IDs handy. An administrator names the department head as a principal in this operation, and every workspace where that person has admin permission is assigned to the department's domain.

## 2. Grouping workspaces by the security group that manages them

A security group is set as an admin on every workspace that a particular product team owns. An administrator names that group as the principal, and every workspace the group administers is assigned to the team's domain in one call, without needing to look up each workspace individually.

## 3. Onboarding an entire tenant's workspaces into a default domain

An organization wants every workspace in the tenant to fall under a baseline domain unless otherwise assigned. An administrator names the entire tenant as the principal, assigning all workspaces where any tenant-wide admin permission applies to that baseline domain in a single request.
