---
plane: Fabric
spotultra_id: "285"
operation_id: Items_ListEventstreams
capability: eventstream/eventstream/list
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 285 — Items_ListEventstreams

## 1. Auditing a workspace's eventstream inventory

A workspace administrator wants a complete picture of what real-time data flows exist in a given workspace before doing cleanup or governance work. Listing the workspace's eventstreams gives them every item's display name, description, and ID in one call, which they can then review or feed into further checks.

## 2. Avoiding a duplicate eventstream name

Before creating a new eventstream, a developer wants to make sure the display name they plan to use isn't already taken in the target workspace. Listing the workspace's eventstreams lets them check the existing display names first, since a duplicate would fail creation.

## 3. Locating an eventstream's ID for follow-up calls

Someone knows an eventstream exists in a workspace, by name, but doesn't have its ID, which most other eventstream operations require. Listing the workspace's eventstreams lets them find the matching display name and read off its ID.
