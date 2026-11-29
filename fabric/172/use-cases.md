---
plane: Fabric
spotultra_id: "172"
operation_id: Items_GetCopyJobDefinition
capability: data-factory/copy-job/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/copyJobs/{copyJobId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 172 — Items_GetCopyJobDefinition

## 1. Reviewing a copy job's configuration before editing it

An engineer wants to change a copy job's source or destination but first needs to see exactly what the current definition contains. They retrieve the full definition so they can inspect its parts before deciding what to change and submitting an updated definition.

## 2. Backing up a copy job's content

Before a workspace migration, a team wants a snapshot of every copy job's underlying content, not just its name. They call this operation for each copy job to pull its definition parts and store them as a backup.

## 3. Auditing what a copy job actually does

A compliance reviewer needs to confirm what a specific copy job moves and how, beyond its display name. They retrieve the copy job's public definition to examine its activities and configuration directly, understanding that the sensitivity label will not appear in the returned content.
