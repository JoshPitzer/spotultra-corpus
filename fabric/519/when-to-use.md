---
plane: Fabric
spotultra_id: "519"
operation_id: Items_UpdateNotebookDefinition
capability: notebook/notebook/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 519 — Items_UpdateNotebookDefinition

## Use this when

- You need to replace an existing notebook's cells and code with new content.
- You're syncing a notebook's content from source control into Fabric so the notebook matches what's committed to Git.
- You want to push an `ipynb` file's content into an existing Fabric notebook, overwriting what's currently there.
- You need the notebook's item metadata refreshed from a `.platform` file at the same time its content is replaced.
- You're automating a deployment pipeline that overwrites a notebook's content as part of promoting it between environments.
