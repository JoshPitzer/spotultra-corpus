---
plane: Fabric
spotultra_id: "51"
operation_id: Domains_ListRoleAssignments
capability: user-access/domain-role-assignments/list
method: GET
path: /v1/admin/domains/{domainId}/roleAssignments
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 51 — Domains_ListRoleAssignments

## 1. Governance review of domain administrators

A Fabric administrator is preparing a periodic access review and needs a complete list of who currently holds Admin or Contributor rights on a given domain. This operation returns every principal assigned to that domain along with their role, tenant-wide.

## 2. Confirming a role assignment took effect

After assigning a new contributor to a domain, an administrator wants to verify the assignment succeeded. Calling this operation returns the current role-assignment list so the administrator can confirm the new principal and role appear as expected.

## 3. Offboarding review for a departing administrator

When an employee who administered a domain is leaving the organization, an administrator needs to identify all domains where that person holds a role. Listing the role assignments for the domain in question surfaces whether the departing employee is still an Admin or Contributor, so their access can be removed.
