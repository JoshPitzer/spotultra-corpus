---
plane: Fabric
spotultra_id: "552"
operation_id: Items_UpdateOrgApp
capability: apps/org-apps/update
method: PATCH
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 552 — Items_UpdateOrgApp

## 1. Renaming an OrgApp

A team wants their OrgApp's display name to reflect the application's new name after a rebrand. Updating the OrgApp with a new `displayName` changes what's shown for it without recreating the item.

## 2. Correcting an OrgApp's description

An OrgApp's description was left blank or contains outdated wording, and someone wants to fill it in or fix it. Updating the OrgApp's `description` field corrects the text in place.

## 3. Applying a naming convention across a workspace

An administrator is standardizing how items are named across a workspace and needs to update an OrgApp's display name to match the new convention. Updating the OrgApp by ID changes its name to the standardized value.
