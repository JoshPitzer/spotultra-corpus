---
plane: Fabric
spotultra_id: "97"
operation_id: Tags_UpdateTag
capability: tags/tags/update
method: PATCH
path: /v1/admin/tags/{tagId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 97 — Tags_UpdateTag

## 1. Fixing a typo in a tag's name

An administrator notices a tenant tag was created with a misspelled display name and wants to correct it without deleting and recreating the tag (which would remove it from every item currently tagged with it). This operation updates the tag's display name in place.

## 2. Renaming a tag after a department reorganization

A department that a tag references has been renamed, and the administrator wants the tag's display name to reflect the new name everywhere it's already applied. Calling this operation with the tag's ID and the new display name updates it once, tenant-wide.

## 3. Standardizing tag naming through an admin tool

An administrative tool with tenant-wide rights runs a periodic pass to enforce a naming convention across all tags, renaming any tag whose display name doesn't match the standard format by calling this operation for each one.
