---
plane: Fabric
spotultra_id: "545"
operation_id: Items_UpdateOrgAppAudience
capability: apps/org-app-audiences/update
method: PATCH
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 545 — Items_UpdateOrgAppAudience

## 1. Renaming an audience after a reorganization

An org app's audience needs a new name to match a renamed team or app. Updating the OrgAppAudience's `displayName` by its ID changes the name in place without touching anything else about the item.

## 2. Fixing a typo in an audience's description

Someone notices the description on an OrgAppAudience has a mistake. Updating just the `description` field corrects it immediately.

## 3. Refreshing an audience's description to match a changed purpose

An OrgAppAudience's intended use has shifted since it was created, and its description no longer reflects that. Updating the description keeps the item's metadata accurate for anyone who looks it up later.
