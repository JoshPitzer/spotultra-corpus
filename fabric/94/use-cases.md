---
plane: Fabric
spotultra_id: "94"
operation_id: Tags_ListTags
capability: tags/tags/list
method: GET
path: /v1/tags
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 94 — Tags_ListTags

## 1. Populating a tag picker before applying tags

A user building a workspace item and wanting to tag it needs to see the available tag names and their IDs first. Calling this operation returns the current tenant and domain tags, giving the exact tag ID to pass to an apply-tags call.

## 2. Auditing which tags exist tenant-wide

A user with the `Tag.Read.All` scope wants a quick read of every tag defined for the tenant, including which ones are scoped to a specific domain, without needing an administrator role. This operation returns that full catalog.

## 3. Paging through a large tag catalog

A tool integrates with Fabric and needs to sync its local cache of tag names and IDs with the tenant's full tag list, which spans multiple pages. The tool calls this operation repeatedly, following the `continuationToken` until no more pages remain.
