---
plane: Fabric
spotultra_id: "509"
operation_id: Items_CreateNotebook
capability: notebook/notebook/create
method: POST
path: /v1/workspaces/{workspaceId}/notebooks
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 509 — Items_CreateNotebook

## Use this when

- You want to create a brand-new, empty notebook in a workspace with just a name and description, to fill in later.
- You want to create a notebook already seeded with cells and code, in either the `ipynb` or `fabricGitSource` format, in a single call.
- You need the new notebook placed in a specific folder within the workspace rather than at the workspace root.
- You want a sensitivity label applied to the notebook as part of creating it.
- You're scripting or automating the provisioning of notebooks as part of setting up a new workspace or project.
- You need to track the progress of notebook creation when it doesn't complete immediately.
