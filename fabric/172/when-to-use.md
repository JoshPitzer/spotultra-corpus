---
plane: Fabric
spotultra_id: "172"
operation_id: Items_GetCopyJobDefinition
capability: data-factory/copy-job/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 172 — Items_GetCopyJobDefinition

## Use this when

- You want to inspect exactly what a copy job does — its activities, sources, and destinations — not just its name or description.
- You need to export a copy job's underlying content so you can review, back it up, or migrate it elsewhere.
- You want to see the raw definition parts of a copy job before making changes to them.
- You need to retrieve a copy job's definition in a specific requested format.
- You want to confirm the current content of a copy job's definition before overwriting it.
- You need to pull a copy job's definition programmatically for auditing or documentation purposes.
- You want to retrieve a copy job's definition, understanding that the sensitivity label will not be included in what's returned.
