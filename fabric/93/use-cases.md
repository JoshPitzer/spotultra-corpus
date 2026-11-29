---
plane: Fabric
spotultra_id: "93"
operation_id: Tags_ListTags
capability: tags/tags/list
method: GET
path: /v1/admin/tags
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 93 — Tags_ListTags

## 1. Building a tenant tag-governance dashboard

An administrative tool authenticated with `Tenant.ReadWrite.All` scope wants to display every tag defined in the tenant, alongside the other admin tag management calls (create, update, delete) it already makes. Calling this Admin-service listing returns the full tag catalog through the same service surface.

## 2. Verifying tag catalog state before a bulk admin cleanup

Before running a bulk tag-deletion pass through the Admin-service delete-tag operation, an administrator wants to confirm the exact set of tags and their IDs that currently exist tenant-wide. This operation supplies that list.

## 3. Auditing domain-scoped tags as part of a compliance tool

A compliance tool running under a service principal with tenant-wide scope needs to enumerate all domain-scoped tags to check they align with the organization's domain structure. Paging through this operation's results, filtering for `DomainTagScope` entries, provides that data.
