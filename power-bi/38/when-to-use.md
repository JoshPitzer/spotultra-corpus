---
plane: PowerBI
spotultra_id: "38"
operation_id: Groups_GetUnusedArtifactsAsAdmin
capability: tenant-inventory-audit/admin-groups/unused-artifacts
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/unused
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 38 — Groups_GetUnusedArtifactsAsAdmin

## Use this when

- As a tenant administrator, you need to know which datasets, reports, and dashboards in a specific workspace haven't been accessed in the last 30 days, as a candidate list for cleanup.
- You are reviewing a workspace before deciding whether to reclaim capacity or storage, and need evidence of which content in it is actually going unused.
- You want the size, creation date, or last-accessed date of stale content in a workspace to help prioritize what to review first.
- You are paging through a large set of unused-content results for one workspace and need the next chunk using a continuation token from a prior call.
- You have already identified a workspace of interest (for example from a tenant-wide inventory) and now want a stale-content report specifically for that workspace.
