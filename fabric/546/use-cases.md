---
plane: Fabric
spotultra_id: "546"
operation_id: Items_GetOrgAppAudienceDefinition
capability: apps/org-app-audiences/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/orgAppAudiences/{orgAppAudienceId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 546 — Items_GetOrgAppAudienceDefinition

## 1. Exporting an audience's definition for source control

A team wants to keep an OrgAppAudience's definition under version control as part of a CI/CD pipeline. Getting the definition returns the file parts needed to check into a repository.

## 2. Backing up an audience's content before editing it

Before making a risky change, someone wants a safety copy of an OrgAppAudience's current definition. Getting the definition captures exactly what the item contains right now.

## 3. Comparing an audience's definition against a reference version

A developer wants to see whether an OrgAppAudience's current definition has drifted from a known-good version. Getting the definition provides the current content to diff against the reference.
