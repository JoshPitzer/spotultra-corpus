---
plane: Fabric
spotultra_id: "599"
operation_id: CustomPools_DeleteWorkspaceCustomPool
capability: spark/custom-pools/delete
method: DELETE
path: /v1/workspaces/{workspaceId}/spark/pools/{poolId}
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 599 — CustomPools_DeleteWorkspaceCustomPool

## Use this when

- You need to permanently remove a Spark custom pool that a team no longer uses.
- You're cleaning up leftover pools created for a project that has since wrapped up.
- A pool was misconfigured beyond what an update can fix, and you want it gone rather than reconfigured.
- You're consolidating multiple pools into fewer, better-sized ones and need to remove the ones being retired.
- You have admin workspace role and are decommissioning Spark compute that's no longer needed in the workspace.
