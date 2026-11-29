---
plane: Fabric
spotultra_id: "541"
operation_id: Items_ListOrgAppAudiences
capability: apps/org-app-audiences/list
method: GET
path: /v1/workspaces/{workspaceId}/orgAppAudiences
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 541 — Items_ListOrgAppAudiences

## 1. Taking inventory of a workspace's audiences

A workspace owner wants to know exactly which OrgAppAudiences live in their workspace before doing any cleanup work. Listing the workspace returns every OrgAppAudience's ID, display name, and description in one pass, giving them the full picture without opening each item individually.

## 2. Finding an audience by name before acting on it

Someone needs the ID of an OrgAppAudience whose name they know, so they can then get, update, or delete it. Listing the workspace's OrgAppAudiences and matching on `displayName` is the way to resolve the name to the ID the other operations require.

## 3. Auditing sensitivity labels across a workspace's audiences

A workspace administrator wants to confirm which OrgAppAudiences have a sensitivity label applied and which don't. Listing the workspace surfaces the `sensitivityLabel` field on each item, letting them spot the ones missing a label at a glance.
