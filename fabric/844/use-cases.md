---
plane: Fabric
spotultra_id: "844"
operation_id: Items_CreateShare
capability: shares/share/create
method: POST
path: /v1/workspaces/{workspaceId}/shares
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 844 — Items_CreateShare

## 1. Creating a share with content

A producer builds a definition listing the assets, recipients and policies and calls this operation with it. The call returns 202, so they poll fabric/91, then read the share with fabric/789 to get its `invitationUrl`.

## 2. Starting with an empty share

A team creates a share with only a `displayName` and `folderId`; the 201 response has no invitation URL yet. Later they add content with fabric/846.

## 3. Copying a share

An engineer exports an existing share's definition with fabric/845 and passes the same parts to this operation in another workspace to create a matching share.
