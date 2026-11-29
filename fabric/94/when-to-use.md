---
plane: Fabric
spotultra_id: "94"
operation_id: Tags_ListTags
capability: tags/tags/list
method: GET
path: /v1/tags
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 94 — Tags_ListTags

## Use this when

- You need to see every tenant and domain tag that currently exists, so you can pick the right tag ID to apply to an item or workspace.
- You're building a tag picker or dropdown in a tool and need the current list of tag names and IDs.
- You hold the `Tag.Read.All` delegated scope and want to list tags without needing a tenant-administrator role.
- You need to page through a large tag catalog using a continuation token.
- You want each tag's scope (tenant-wide versus a specific domain) alongside its name and ID.
