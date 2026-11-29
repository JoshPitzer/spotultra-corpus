---
plane: Fabric
spotultra_id: "513"
operation_id: Items_GetNotebookDefinition
capability: notebook/notebook/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 513 — Items_GetNotebookDefinition

## Use this when

- You need to read the actual cells and code of a specific, already-identified notebook, not just its name or description.
- You're exporting a notebook's content to source control or a backup location and need its full definition.
- You want the notebook's content returned as `.ipynb` for use in a Jupyter-compatible tool.
- You want the notebook's content returned as `fabricGitSource` (per-cell `.py`, `.scala`, `.r`, or `.sql` files) for a Git-based workflow.
- You're comparing a notebook's current content against a known-good version before deciding whether to update it.
- You're building a migration or copy tool that needs to read one notebook's full definition so it can recreate it elsewhere.
