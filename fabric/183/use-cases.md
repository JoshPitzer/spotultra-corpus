---
plane: Fabric
spotultra_id: "183"
operation_id: Items_ListDataAgents
capability: agents/data-agent/list
method: GET
path: /v1/workspaces/{workspaceId}/dataAgents
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 183 — Items_ListDataAgents

## 1. Taking inventory of a workspace's data agents

A workspace owner wants a quick picture of every DataAgent that has been set up in a given workspace, including ones tucked away in subfolders. Listing the DataAgents gives them the display names, descriptions, and IDs in one pass, without having to open each item individually.

## 2. Checking for a naming collision before creating a new agent

Before creating a new DataAgent, someone wants to confirm a workspace doesn't already have one with the same purpose or name. Listing the existing DataAgents lets them scan display names and descriptions first, avoiding a duplicate.

## 3. Finding the ID of a data agent to act on next

Someone knows a DataAgent by name but needs its item ID to get its details, update it, or delete it through another operation. Listing the workspace's DataAgents surfaces the ID attached to that display name so the follow-up call can target it directly.
