---
plane: Fabric
spotultra_id: "48"
operation_id: Domains_AssignDomainWorkspacesByIds
capability: domains/domain-workspaces/assign-by-ids
method: POST
path: /v1/admin/domains/{domainId}/assignWorkspaces
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 48 — Domains_AssignDomainWorkspacesByIds

## 1. Onboarding a named set of workspaces into a governance domain

A Fabric administrator has identified three finance workspaces that must be governed under the "Finance" domain's policies. Rather than moving each workspace through a separate manual step, they call this operation once with the three workspace IDs, and all three become part of the domain immediately.

## 2. Correcting a misassigned workspace

A workspace was created before the domain structure existed and never got placed under the right domain. An administrator who already knows the workspace's ID uses this operation to assign it to the correct domain, overriding whatever domain (if any) it was previously associated with.

## 3. Bulk-aligning workspaces from an external inventory report

An administrator exports a list of workspace IDs that a compliance report flagged as belonging under a particular regulatory domain. They pass that full list of IDs to this operation in one request, bringing every flagged workspace under the domain in a single call.
