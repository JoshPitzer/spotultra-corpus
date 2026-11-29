---
plane: Fabric
spotultra_id: "48"
operation_id: Domains_AssignDomainWorkspacesByIds
capability: domains/domain-workspaces/assign-by-ids
method: POST
path: /v1/admin/domains/{domainId}/assignWorkspaces
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 48 — Domains_AssignDomainWorkspacesByIds

## Use this when

- You know the exact workspaces that should belong to a domain and want to place them there by ID.
- A short, specific list of workspaces needs to move into a domain in one call rather than one at a time.
- You are onboarding a handful of named workspaces into a domain's governance and policy boundary.
- You already have the workspace IDs on hand (from another inventory or report) and want to assign precisely those, and no others.
- You need to correct a domain assignment for particular workspaces that ended up in the wrong domain.
