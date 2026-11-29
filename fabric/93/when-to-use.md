---
plane: Fabric
spotultra_id: "93"
operation_id: Tags_ListTags
capability: tags/tags/list
method: GET
path: /v1/admin/tags
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 93 — Tags_ListTags

## Use this when

- You need to see every tenant and domain tag that exists, and your integration already authenticates with tenant-wide `Tenant.Read.All` or `Tenant.ReadWrite.All` scope.
- You're calling through the Fabric Admin API surface (paths under `/v1/admin/`) as part of a governance or administrative tool rather than an ordinary tagging workflow.
- You want each tag's scope (tenant-wide versus a specific domain) alongside its name and ID, using the Admin service's response shape.
- You need to page through a large tag catalog using a continuation token.
- You're building an administrative tool that already uses other `/v1/admin/tags/*` operations (create, update, delete) and want the matching list call from the same service surface.
