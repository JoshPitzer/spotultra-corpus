---
plane: PowerBI
spotultra_id: "38"
operation_id: Groups_GetUnusedArtifactsAsAdmin
capability: tenant-inventory-audit/admin-groups/unused-artifacts
method: GET
path: /v1.0/myorg/admin/groups/{groupId}/unused
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 38 — Groups_GetUnusedArtifactsAsAdmin

## 1. Identifying cleanup candidates in a workspace

A tenant administrator suspects a particular workspace has accumulated stale content and wants a concrete list of datasets, reports, and dashboards no one has used in the last 30 days. This operation returns exactly that list for the specified workspace.

## 2. Sizing up storage to reclaim

Before consolidating a workspace's capacity, an administrator wants to know how large the unused datasets in it are. This operation's `artifactSizeInMB` field, where available, gives a size figure for each unused item to help prioritize what to remove.

## 3. Paging through unused content in a large workspace

A workspace has more unused items than fit in a single response. The administrator uses the `continuationToken` from the first response to retrieve subsequent pages of unused artifact entities for the same workspace.
