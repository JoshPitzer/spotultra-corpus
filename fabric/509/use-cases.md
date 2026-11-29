---
plane: Fabric
spotultra_id: "509"
operation_id: Items_CreateNotebook
capability: notebook/notebook/create
method: POST
path: /v1/workspaces/{workspaceId}/notebooks
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 509 — Items_CreateNotebook

## 1. Starting a new blank notebook for a project

A data scientist starting a new project wants an empty notebook shell in the team's workspace, named for the project, to begin writing code in. Creating a notebook with just a `displayName` and `description` — no definition required — provisions that empty starting point.

## 2. Provisioning a notebook pre-loaded with starter code

An engineer building a template wants new notebooks to arrive already containing a set of standard cells (for example, imports and configuration boilerplate) rather than being blank. Supplying a `definition` with `parts` in `ipynb` or `fabricGitSource` format at creation time seeds the notebook with that content immediately.

## 3. Automating workspace setup as part of a deployment pipeline

A CI/CD pipeline that provisions new Fabric workspaces for each environment needs to create the standard set of notebooks in the right folder of each new workspace, without a person doing it by hand. Calling create notebook with `folderId` set to the target folder places each notebook exactly where the pipeline expects it.
