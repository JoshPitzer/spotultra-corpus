---
plane: Fabric
spotultra_id: "152"
operation_id: Workspaces_ApplyWorkspaceTags
capability: tags/workspace-tags/apply
method: POST
path: /v1/workspaces/{workspaceId}/applyTags
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 152 — Workspaces_ApplyWorkspaceTags

## 1. Classifying a workspace by owning department

A workspace admin wants their workspace labeled "Finance" so it's clear which department owns it when browsing the tenant's workspace list. Calling this operation with the workspace's ID and the Finance tag's ID applies that label to the whole workspace.

## 2. Tagging a workspace for a specific project

A team stands up a new workspace for a time-boxed project and wants it tagged "Engineering P1" so it can be tracked and later filtered alongside other project workspaces. The workspace admin applies the relevant tag ID to the workspace.

## 3. Applying multiple classification tags to a workspace at once

A workspace admin needs the workspace labeled with both a domain tag and a tenant tag simultaneously, rather than making two separate calls. Supplying both tag IDs in the same `tags` array applies them to the workspace in one request.
