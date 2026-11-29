---
plane: Fabric
spotultra_id: "513"
operation_id: Items_GetNotebookDefinition
capability: notebook/notebook/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 513 — Items_GetNotebookDefinition

## 1. Backing up a notebook's content to source control

An engineer wants to check a notebook's actual code into a Git repository as part of a CI/CD process. Retrieving the notebook's definition in `fabricGitSource` format returns the per-cell source files needed for that commit.

## 2. Exporting a notebook to a Jupyter-compatible format

A data scientist wants to download a Fabric notebook's content to work with it locally in a standard Jupyter tool. Requesting the definition in `ipynb` format returns the notebook content in that portable format.

## 3. Reviewing a notebook's code before approving a change

Before signing off on a notebook that's about to be promoted to production, a reviewer wants to read its full current code, not just its name and description. Getting the notebook's definition returns the actual cells for that review.
