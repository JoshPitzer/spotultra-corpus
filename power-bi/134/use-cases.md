---
plane: PowerBI
spotultra_id: "134"
operation_id: Groups_DeleteGroup
capability: workspaces-folders/workspaces/delete
method: DELETE
path: /v1.0/myorg/groups/{groupId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 134 — Groups_DeleteGroup

## 1. Retiring a finished project workspace

A team wrapped up a Power BI project and the workspace that held its datasets, reports, and dashboards is no longer needed. Someone with rights over that workspace deletes the group outright so it stops appearing in the tenant and no longer holds unused content.

## 2. Cleaning up a workspace created for embedding

A developer building a Power BI Embedded solution created workspaces on behalf of customers using a service principal profile, and one of those customer workspaces needs to be removed as part of offboarding that tenant. The service principal profile calls this operation to delete the group programmatically.

## 3. Tearing down a temporary test workspace

Someone spun up a Power BI workspace to try out a new report or dataset design and is finished experimenting. Rather than leaving it behind, they delete the group in one call, removing the test workspace from the tenant.
