---
plane: Fabric
spotultra_id: "62"
operation_id: Domains_ListDomains
capability: domains/domains/list
method: GET
path: /v1/admin/domains
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 62 — Domains_ListDomains

## 1. Building a tenant-wide domain inventory

A Fabric administrator generates a complete list of every domain in the tenant, including default sensitivity labels, for a governance report.

## 2. Finding domains with assigned workspaces

An administrator filters the tenant-wide domain list to only those with at least one assigned workspace, to see which domains are actively in use.

## 3. Prioritizing cleanup of unused domains

An administrator filters for non-empty domains to identify which domains are empty and could be candidates for removal.
