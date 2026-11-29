---
plane: Fabric
spotultra_id: "557"
operation_id: Workspaces_ProvisionIdentity
capability: workspaces-folders/workspace-identity/provision
method: POST
path: /v1/workspaces/{workspaceId}/provisionIdentity
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 557 — Workspaces_ProvisionIdentity

## 1. Enabling identity-based authentication for a Dataflow Gen2

A team building a Dataflow Gen2 in a workspace wants the dataflow to connect to a data source using the workspace's own identity instead of a shared credential. This operation provisions the workspace identity first, so it becomes available to select as an authentication method inside the dataflow.

## 2. Setting up a new workspace with its own managed identity

As part of standing up a new workspace for a project, a workspace admin wants every item created inside it to be able to authenticate as the workspace rather than as an individual user. This operation creates the application ID and service principal ID that make that identity available.

## 3. Replacing shared service-principal credentials with a workspace-scoped identity

A governance review flags that several workspace items authenticate using a broadly shared service principal. The workspace admin provisions a dedicated identity for the workspace with this operation so items can be reconfigured to use a scoped, workspace-specific identity instead.
