---
plane: Fabric
spotultra_id: "289"
operation_id: Items_UpdateEventstream
capability: eventstream/eventstream/update
method: PATCH
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 289 — Items_UpdateEventstream

## 1. Renaming an eventstream after a project change

A project that owns an eventstream has been renamed, and the eventstream's display name no longer matches the new project name. Updating the eventstream's `displayName` brings it in line with the current naming.

## 2. Documenting an eventstream's purpose

An eventstream was created without a description, and a teammate now wants its purpose recorded so others understand what it's for. Updating the eventstream's `description` adds that documentation without touching anything else about the item.

## 3. Correcting a mislabeled eventstream

Someone notices that an existing eventstream was given a display name that doesn't reflect what it actually streams. Updating the eventstream's `displayName` corrects the label while leaving the item's underlying configuration untouched.
