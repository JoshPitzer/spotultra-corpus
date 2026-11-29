---
plane: Fabric
spotultra_id: "167"
operation_id: Items_ListCopyJobs
capability: data-factory/copy-job/list
method: GET
path: /v1/workspaces/{workspaceId}/copyJobs
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 167 — Items_ListCopyJobs

## Use this when

- Seeing every copy job that currently exists in a workspace, without already knowing their IDs.
- Building an inventory or audit of the copy jobs that live in a workspace and its nested folders.
- Checking whether a copy job with a particular display name already exists before creating a new one.
- Finding the ID of a specific copy job so it can be looked up, updated, or run elsewhere.
- Browsing the copy jobs that sit inside one specific folder of a workspace, rather than the whole workspace.
- Paging through the full set of copy jobs in a workspace that has too many to return in a single response.
- Confirming that a workspace has no copy jobs at all before deciding whether to create one.
