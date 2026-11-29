---
plane: Fabric
spotultra_id: "51"
operation_id: Domains_ListRoleAssignments
capability: user-access/domain-role-assignments/list
method: GET
path: /v1/admin/domains/{domainId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 51 — Domains_ListRoleAssignments

## Use this when

- You're a Fabric administrator and need to see exactly which users, groups, or service principals currently hold the Admin or Contributor role on a specific domain.
- You're auditing domain governance and need a complete, tenant-wide list of a domain's current role assignments before making changes.
- You need to confirm that a domain admin or contributor assignment took effect after a recent change.
- You're investigating who can currently administer or contribute to a domain as part of an access review or offboarding process.
- You need to page through a domain's full role-assignment list using a continuation token because the domain has many assigned principals.
- You want to compare a domain's current admins and contributors against what governance policy expects.
