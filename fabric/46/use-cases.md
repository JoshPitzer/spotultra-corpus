---
plane: Fabric
spotultra_id: "46"
operation_id: Domains_DeleteDomain
capability: domains/domains/delete
method: DELETE
path: /v1/admin/domains/{domainId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 46 — Domains_DeleteDomain

## 1. Decommissioning an obsolete domain

A Fabric administrator is retiring a domain created for a department that no longer exists and needs it permanently removed from the tenant.

## 2. Removing a duplicate domain

An administrator discovers two domains were created for the same purpose by mistake and deletes the redundant one to keep the domain hierarchy clean.

## 3. Cleaning up a test domain

After finishing an evaluation of domain-based governance, an administrator deletes the temporary domain that was created for testing.
