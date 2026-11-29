---
plane: Fabric
spotultra_id: "519"
operation_id: Items_UpdateNotebookDefinition
capability: notebook/notebook/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/notebooks/{notebookId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 519 — Items_UpdateNotebookDefinition

## 1. Syncing a notebook from source control

A team keeps a notebook's source files in Git and wants a deployment step to push the latest committed version into the corresponding Fabric notebook, replacing whatever's currently there. Updating the notebook's definition with the `fabricGitSource` content from the repository accomplishes that sync.

## 2. Promoting a tested notebook to production

After validating a notebook's changes in a development workspace, a release process overwrites the production notebook's content with the validated version. Calling update definition against the production notebook's ID replaces its content with the tested version.

## 3. Restoring a notebook to a known-good version

A notebook was accidentally edited into a broken state, and the team has a known-good backup of its definition. Calling update definition with the backed-up content overwrites the broken notebook with the working version.
