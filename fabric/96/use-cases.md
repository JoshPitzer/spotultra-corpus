---
plane: Fabric
spotultra_id: "96"
operation_id: Tags_DeleteTag
capability: tags/tags/delete
method: DELETE
path: /v1/admin/tags/{tagId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 96 — Tags_DeleteTag

## 1. Retiring a tag after a project ends

An administrator managing tags for a now-completed project wants the project's tag permanently removed from the tenant, since it's no longer relevant and shouldn't appear as an option for future tagging. This operation deletes it by ID.

## 2. Cleaning up a duplicate or mistakenly created tag

Two similarly named tags were created by accident, and an administrator wants to remove the redundant one entirely rather than leave it available for use. Calling this operation with the duplicate tag's ID deletes it.

## 3. Pruning unused tags through an admin tool

An administrative tool with tenant-wide rights periodically reviews the tag catalog, identifies tags no longer applied to any item, and deletes each one to keep the tag list manageable.
