---
plane: Fabric
spotultra_id: "52"
operation_id: Domains_RoleAssignmentsBulkAssign
capability: user-access/domain-role-assignments/bulk-assign
method: POST
path: /v1/admin/domains/{domainId}/roleAssignments/bulkAssign
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 52 — Domains_RoleAssignmentsBulkAssign

## 1. Standing up governance for a new domain

A Fabric administrator has just created a domain and needs to assign a set of users as domain Admins so they can manage it going forward. This operation assigns all the intended admins to the domain in a single bulk request instead of one call per person.

## 2. Granting a security group contributor rights

An administrator wants an entire security group to have Contributor rights on a domain so its members can help organize workspaces under it. Submitting the group as a principal with type Contributor grants that role to the group in one call.

## 3. Enabling a service principal to automate domain management

A team has a service principal that runs scheduled governance automation and needs Contributor rights on a specific domain to do its job. This operation assigns the service principal to the domain's Contributor role so the automation can proceed without a human administrator in the loop.
