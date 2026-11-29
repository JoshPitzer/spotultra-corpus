---
plane: Fabric
spotultra_id: "310"
operation_id: Git_Connect
capability: deployment-lifecycle/git-connection/connect
method: POST
path: /v1/workspaces/{workspaceId}/git/connect
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 310 — Git_Connect

## 1. Onboarding a new workspace onto source control

A team has just created a workspace for a new project and wants its Fabric items tracked in an Azure DevOps repository. Connecting the workspace to the repository, branch, and directory establishes the link that later syncing steps will use.

## 2. Standardizing GitHub-backed workspaces across a team

A platform team is rolling out GitHub as the Git provider for several workspaces and has set up a configured connection for shared credentials. Connecting each workspace to the appropriate GitHub repository and branch, using that configured connection, brings every workspace under consistent source control.

## 3. Repointing Git integration setup during a migration

An organization is restructuring its Fabric workspaces and needs a workspace to be linked to a different repository directory than before. Connecting the workspace to the new repository, branch, and directory establishes the updated link ahead of a fresh sync.
