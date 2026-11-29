---
plane: Fabric
spotultra_id: "59"
operation_id: Domains_UpdateDomain
capability: domains/domains/update
method: PATCH
path: /v1/admin/domains/{domainId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 59 — Domains_UpdateDomain

## 1. Renaming a domain after a reorg

A Fabric administrator renames a domain to reflect a department that was restructured, using the current release version of the admin update API.

## 2. Clarifying a domain's purpose

An administrator updates a domain's description so other admins understand its intended use.

## 3. Applying a sensitivity label tenant-wide

An administrator sets or clears a domain's default sensitivity label as part of a tenant-wide data governance policy.
