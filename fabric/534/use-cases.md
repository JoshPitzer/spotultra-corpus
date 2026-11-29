---
plane: Fabric
spotultra_id: "534"
operation_id: Items_ListOperationsAgents
capability: agents/operations-agent/list
method: GET
path: /v1/workspaces/{workspaceId}/operationsAgents
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 534 — Items_ListOperationsAgents

## 1. Finding an operations agent's ID by name

Someone knows the display name of an operations agent in a workspace but not its item ID, which they need for a follow-up call like getting its details or definition. Listing the operations agents in the workspace and matching on `displayName` is the straightforward way to resolve the name to an `id`.

## 2. Auditing which operations agents exist in a workspace

A workspace viewer wants a complete inventory of the operations agents present in a workspace, including ones tucked away in nested folders, perhaps to review naming, sensitivity labels, or tagging consistency. This operation's default recursive behavior returns every operations agent under the workspace in one pass (paged as needed).

## 3. Checking which operations agents are active

Before making changes elsewhere, someone wants to know which operations agents in a workspace are currently `Active` versus `Inactive`. Listing the workspace's operations agents surfaces each item's `properties.state`, giving that status at a glance without opening each agent individually.
