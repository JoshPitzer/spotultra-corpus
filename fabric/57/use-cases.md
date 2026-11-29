---
plane: Fabric
spotultra_id: "57"
operation_id: Domains_ListDomainWorkspaces
capability: domains/domain-workspaces/list-workspaces
method: GET
path: /v1/admin/domains/{domainId}/workspaces
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 57 — Domains_ListDomainWorkspaces

## 1. Auditing domain membership before a governance review

An administrator preparing for a compliance review needs a current, accurate list of every workspace assigned to a regulated domain. They call this operation to retrieve the full roster of workspace IDs and display names before the review begins.

## 2. Confirming a bulk assignment took effect

After running a bulk assignment operation against a domain, an administrator wants to confirm the expected workspaces actually landed in the domain. They call this operation to list the domain's current workspaces and check the results against what was expected.

## 3. Verifying a domain is empty before deleting it

Before deleting a domain, an administrator wants to be certain no workspaces remain assigned to it. They call this operation to list the domain's workspaces and confirm the list is empty before proceeding with deletion.
