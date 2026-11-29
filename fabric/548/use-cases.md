---
plane: Fabric
spotultra_id: "548"
operation_id: Items_ListOrgApps
capability: apps/org-apps/list
method: GET
path: /v1/workspaces/{workspaceId}/orgApps
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 548 — Items_ListOrgApps

## 1. Auditing a workspace's OrgApp inventory

A workspace administrator wants a full accounting of the OrgApps a workspace holds before a compliance review. Listing the OrgApps in the workspace, recursing through its folders, gives them every item's display name, description, and sensitivity label in one pass.

## 2. Finding an OrgApp's ID before acting on it

A caller knows an OrgApp's display name but not its ID, and needs the ID to call an operation that requires it. Listing the workspace's OrgApps and matching on display name is the way to resolve the name to the item's ID.

## 3. Scoping discovery to one folder

A workspace organizes its content into folders, and someone only wants the OrgApps that live directly in one particular folder rather than the whole workspace tree. Passing that folder's ID as the root and setting `recursive` to false limits the listing to exactly that folder.
