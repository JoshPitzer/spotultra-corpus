---
plane: Fabric
spotultra_id: "58"
operation_id: Domains_GetDomain
capability: domains/domains/get
method: GET
path: /v1/admin/domains/{domainId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 58 — Domains_GetDomain

## 1. Auditing a domain's sensitivity label

A Fabric administrator reviewing tenant data governance wants to see a specific domain's default sensitivity label, regardless of their own workspace access to it.

## 2. Verifying domain configuration before a policy change

Before making a tenant-wide policy change, an administrator confirms a domain's current settings using the supported, non-preview admin API.

## 3. Looking up a domain outside the administrator's own workspaces

An administrator needs details on a domain they don't personally have workspace access to, which the tenant-wide admin lookup provides.
