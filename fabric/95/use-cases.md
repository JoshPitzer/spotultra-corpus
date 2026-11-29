---
plane: Fabric
spotultra_id: "95"
operation_id: Tags_BulkCreateTags
capability: tags/tags/create
method: POST
path: /v1/admin/tags/bulkCreateTags
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 95 — Tags_BulkCreateTags

## 1. Setting up a new tenant-wide tag taxonomy

A Fabric administrator onboarding a new tenant wants to create a standard set of tags such as "Finance", "Human resources", and "Engineering" all at once, at the tenant level, before any workspaces start using them. This operation creates all of them in a single request.

## 2. Creating domain-scoped project tags

An administrator managing a specific business domain needs new tags such as "Finance 2024" and "HR 2024" that apply only within that domain. Supplying the domain's ID as the scope creates tags restricted to that domain rather than the whole tenant.

## 3. Automating tag provisioning from a governance system

A governance tool running under a service principal with `Tenant.ReadWrite.All` scope periodically syncs a list of approved tag names from an external system into Fabric, creating any tags that don't yet exist in one bulk call.
