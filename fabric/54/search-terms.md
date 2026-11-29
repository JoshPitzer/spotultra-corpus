---
plane: Fabric
spotultra_id: "54"
operation_id: Domains_SyncRoleAssignmentsToSubdomains
capability: user-access/domain-role-assignments/sync-to-subdomains
method: POST
path: /v1/admin/domains/{domainId}/roleAssignments/syncToSubdomains
host: api.fabric.microsoft.com
is_write: true
document: search-terms
---

# Fabric 54 — Domains_SyncRoleAssignmentsToSubdomains

## Search terms

1. propagate domain contributors to all subdomains
2. sync a domain's role assignments down to its subdomains
3. apply parent domain's contributor list to child domains
4. tenant admin push domain roles onto subdomains
5. keep subdomain permissions consistent with the parent domain
6. resynchronize subdomain contributors after a domain update
7. inherit role assignments from a domain into its subdomains
8. fix drifted subdomain governance roles in one request
9. cascade domain admin or contributor assignments to subdomains
10. update all subdomains to match the parent domain's roles
