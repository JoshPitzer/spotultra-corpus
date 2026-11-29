---
plane: Fabric
spotultra_id: "56"
operation_id: Domains_UnassignDomainWorkspacesByIds
capability: domains/domain-workspaces/unassign-by-ids
method: POST
path: /v1/admin/domains/{domainId}/unassignWorkspaces
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 56 — Domains_UnassignDomainWorkspacesByIds

## 1. Removing workspaces that were assigned to the wrong domain

An administrator notices that two workspaces ended up in the wrong domain during a bulk assignment. Rather than clearing the whole domain, they pass just those two workspace IDs to this operation to remove them, leaving every other workspace in the domain untouched.

## 2. Detaching a workspace ahead of a domain move

A workspace needs to move from one domain to another as part of a reorganization. An administrator first unassigns it from its current domain by ID using this operation, as part of the workspace's transition to its new domain.

## 3. Cleaning up decommissioned workspaces from domain membership

A set of workspaces is being retired, and their IDs are already known from a decommissioning list. An administrator submits that list of workspace IDs to remove them from the domain's assignment before the workspaces themselves are deleted elsewhere.
