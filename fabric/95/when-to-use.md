---
plane: Fabric
spotultra_id: "95"
operation_id: Tags_BulkCreateTags
capability: tags/tags/create
method: POST
path: /v1/admin/tags/bulkCreateTags
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 95 — Tags_BulkCreateTags

## Use this when

- As a Fabric administrator, you need to set up a new set of tenant-wide tags (for example, department names or project codes) before anyone can start applying them.
- You want to create several tags in a single call rather than one at a time.
- You need tags scoped to a specific domain, so that only items within that domain use them.
- You're standing up an initial tag taxonomy for a newly onboarded tenant or business unit.
- A governance or provisioning tool run under a service principal with tenant-wide rights needs to programmatically create new tags as part of a setup process.
