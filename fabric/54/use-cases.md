---
plane: Fabric
spotultra_id: "54"
operation_id: Domains_SyncRoleAssignmentsToSubdomains
capability: user-access/domain-role-assignments/sync-to-subdomains
method: POST
path: /v1/admin/domains/{domainId}/roleAssignments/syncToSubdomains
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 54 — Domains_SyncRoleAssignmentsToSubdomains

## 1. Propagating a governance update across a domain hierarchy

A Fabric administrator has just updated the Contributor list on a parent domain and wants every subdomain beneath it to reflect the same contributors immediately. This operation synchronizes the parent domain's current Contributor role assignments onto all of its subdomains in one call.

## 2. Standardizing access after a domain reorganization

After restructuring a business unit's domain tree, an administrator wants newly created subdomains to inherit the parent domain's existing role assignments rather than starting empty. Running this operation applies the parent's role assignments consistently across the hierarchy.

## 3. Fixing drifted subdomain permissions

An administrator notices that some subdomains have fallen out of sync with the parent domain's intended Contributor list due to manual, inconsistent changes over time. This operation resynchronizes the subdomains' assignments from the parent domain in a single request, removing the need to fix each subdomain by hand.
