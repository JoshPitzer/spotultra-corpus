---
plane: Fabric
spotultra_id: "925"
operation_id: Contexts_CreateOrUpdateContext
capability: playbooks/playbook/create-or-update-context
method: PUT
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 925 — Contexts_CreateOrUpdateContext

## 1. Uploading a runbook

A Curator creates a group with fabric/926 and uploads a Markdown runbook into it with fabric/925, with `content.type` `text/markdown`; the call returns 201.

## 2. Pointing to a report

A Curator adds a reference context with fabric/925: `sourceType` `FabricIQ`, `itemType` `Report`, and the report's `workspaceId` and `itemId` as `identifiers`, with a summary saying what the report covers.

## 3. Summary only

Only the summary of a context needs to change. Instead of sending the whole context again with fabric/925, the Curator uses fabric/888, which keeps the content or reference.
