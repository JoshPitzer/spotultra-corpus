---
plane: Fabric
spotultra_id: "576"
operation_id: Workspaces_AddWorkspaceRoleAssignment
capability: user-access/workspace-roles/add
method: POST
path: /v1/workspaces/{workspaceId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 576 — Workspaces_AddWorkspaceRoleAssignment

## 1. Onboarding a new team member to a workspace

A new analyst joins a project and needs Contributor access to the team's workspace to start building content. Adding a role assignment for the analyst's user principal with the Contributor role grants exactly that access.

## 2. Granting a security group access instead of individuals

A workspace owner wants an entire department's security group to have Viewer access to a reporting workspace, rather than adding each person individually. Adding one role assignment for the group principal covers everyone in it at once.

## 3. Enabling a service principal for automation

A team has built an automated pipeline that needs to publish content into a workspace on a schedule. Adding a role assignment for the pipeline's service principal with the Member role lets the automation authenticate and act on the workspace.
