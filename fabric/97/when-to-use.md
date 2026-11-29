---
plane: Fabric
spotultra_id: "97"
operation_id: Tags_UpdateTag
capability: tags/tags/update
method: PATCH
path: /v1/admin/tags/{tagId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 97 — Tags_UpdateTag

## Use this when

- As a Fabric administrator, you need to rename an existing tag, for example to fix a typo or reflect an updated department name.
- A tag's display name has become outdated (a project ended, a team renamed) and needs to be updated without recreating the tag or re-applying it everywhere it's used.
- You know the exact tag ID you want to rename, typically found via a list-tags call beforehand.
- You want the rename to take effect everywhere the tag is already applied, without touching those existing item or workspace associations.
- An administrative tool with tenant-wide rights needs to programmatically standardize tag naming conventions.
