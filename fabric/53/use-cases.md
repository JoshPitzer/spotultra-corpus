---
plane: Fabric
spotultra_id: "53"
operation_id: Domains_RoleAssignmentsBulkUnassign
capability: user-access/domain-role-assignments/bulk-unassign
method: POST
path: /v1/admin/domains/{domainId}/roleAssignments/bulkUnassign
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 53 — Domains_RoleAssignmentsBulkUnassign

## 1. Offboarding a departing domain administrator

A Fabric administrator needs to remove a departing employee's Admin role from a domain as part of the offboarding checklist. This operation removes the employee's principal from the domain's Admin role in a single request.

## 2. Revoking a security group's contributor access

A team's responsibilities have changed and their security group should no longer have Contributor rights on a domain. Submitting the group as a principal with type Contributor removes that role from the group in one call.

## 3. Cleaning up after decommissioning an automation

A service principal that used to run domain-management automation has been retired, and its Contributor role on the domain is no longer needed. This operation removes the service principal from the domain's Contributor role so it no longer retains governance rights.
