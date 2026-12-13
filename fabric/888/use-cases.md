---
plane: Fabric
spotultra_id: "888"
operation_id: Contexts_UpdateContext
capability: playbooks/playbook/update-context
method: PATCH
path: /v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 888 — Contexts_UpdateContext

## 1. Refreshing a summary

A Curator rewrites the summary of a reference context that points to a report, with fabric/888, so it matches what the report now covers.

## 2. Small edit without a full definition

Instead of reading the whole hierarchy with fabric/899 and writing it back with fabric/901, a Curator changes one summary with fabric/888.

## 3. Summary too long

fabric/888 returns `InvalidContextSummary`; the Curator shortens the text to fit 2,048 bytes and calls it again.
