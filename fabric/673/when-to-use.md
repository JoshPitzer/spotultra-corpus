---
plane: Fabric
spotultra_id: "673"
operation_id: RestorePoints_RestoreToRestorePoint
capability: warehouse/restore-points/restore
method: POST
path: /v1/workspaces/{workspaceId}/warehouses/{warehouseId}/restorePoints/{restorePointId}/restore
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 673 — RestorePoints_RestoreToRestorePoint

## Use this when

- Bad data was loaded into a warehouse and you need to roll it back to how it looked before the load ran.
- An accidental delete or update corrupted warehouse tables and you want to revert the whole warehouse to a known-good point in time.
- A failed transformation job left a warehouse in an inconsistent state and you want to put it back to the state captured just before the job started.
- You created a restore point specifically as a safety net before a risky change, and that change went wrong, so now you want to revert the warehouse to that snapshot.
- A scheduled or automatic restore point exists from earlier in the day and you want the warehouse's actual data content reverted to that moment.
- You need to undo the cumulative effect of several recent changes at once by reverting the warehouse back to a single earlier restore point, rather than undoing each change individually.
