---
plane: Fabric
spotultra_id: "384"
operation_id: Items_ListItemAccessDetails
capability: user-access/access-details/item
method: GET
path: /v1/admin/workspaces/{workspaceId}/items/{itemId}/users
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 384 — Items_ListItemAccessDetails

## 1. Investigating who can reshare a sensitive report

A tenant admin is following up on a data-leak concern involving a specific report and needs to know exactly which users or groups can reshare it versus only view it. Listing the item's access details returns each principal's precise permission set on that report.

## 2. Auditing service principal permissions on a critical item

A tenant admin wants to confirm which service principals hold write or execute permissions on a critical notebook, as part of a security review. Listing the item's access details surfaces every service principal with access and exactly what each one can do.

## 3. Answering a support request about item access

A support request asks why a particular user cannot edit a semantic model. A tenant admin looks up the item's access details, supplying the item type, to see exactly what permissions that user currently holds on it.
