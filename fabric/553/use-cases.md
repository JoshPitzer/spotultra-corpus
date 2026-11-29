---
plane: Fabric
spotultra_id: "553"
operation_id: Items_GetOrgAppDefinition
capability: apps/org-apps/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgApps/{orgAppId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 553 — Items_GetOrgAppDefinition

## 1. Backing up an OrgApp's definition before a change

A team is about to update an OrgApp's content and wants a copy of the current definition first, in case they need to roll back. Retrieving the OrgApp's definition captures its exact current state.

## 2. Exporting a definition for reuse elsewhere

Someone wants to take an OrgApp's packaged content and recreate an equivalent item in another workspace. Retrieving the definition returns the parts needed to build that equivalent item.

## 3. Reviewing what an OrgApp actually contains

Before approving or trusting an OrgApp, a reviewer wants to inspect its actual definition parts rather than just its display name and description. Retrieving the definition surfaces the underlying content for review.
