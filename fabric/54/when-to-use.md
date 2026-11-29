---
plane: Fabric
spotultra_id: "54"
operation_id: Domains_SyncRoleAssignmentsToSubdomains
capability: user-access/domain-role-assignments/sync-to-subdomains
method: POST
path: /v1/admin/domains/{domainId}/roleAssignments/syncToSubdomains
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 54 — Domains_SyncRoleAssignmentsToSubdomains

## Use this when

- You're a Fabric administrator and want a domain's current Contributors (or Admins, where supported) reflected on every subdomain beneath it, without reassigning each subdomain individually.
- You've just updated the Contributor list on a parent domain and want that same set of contributors applied consistently across its entire subdomain hierarchy.
- You're standardizing governance across a domain tree so that subdomains inherit their parent's role assignments rather than drifting out of sync over time.
- You've restructured your domain hierarchy and need newly created or reorganized subdomains to pick up the parent domain's existing role assignments.
- You want to avoid manually re-adding the same contributors to each subdomain after a change at the parent-domain level.
- You're auditing a domain hierarchy and decide the fastest fix for inconsistent subdomain contributor lists is to resynchronize them from the parent domain.
