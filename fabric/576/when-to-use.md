---
plane: Fabric
spotultra_id: "576"
operation_id: Workspaces_AddWorkspaceRoleAssignment
capability: user-access/workspace-roles/add
method: POST
path: /v1/workspaces/{workspaceId}/roleAssignments
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 576 — Workspaces_AddWorkspaceRoleAssignment

## Use this when

- A new team member needs to be granted a role — Admin, Member, Contributor, or Viewer — on a specific workspace.
- A workspace owner wants to give a security group access to the workspace rather than adding people one at a time.
- Someone is onboarding a service principal or managed identity so an automated process can work with the workspace's content.
- An admin wants to grant every user in the tenant view access to a workspace by adding the entire-tenant principal with the Viewer role.
- A workspace owner is expanding a project team and needs to add several new contributors to the workspace.
- Someone needs to restore access for a person who lost their workspace role and needs it granted again.
- The principal's Microsoft Entra object ID is known. A user named only by email address or sign-in name is added through PowerBI 245, which makes the same grant.
