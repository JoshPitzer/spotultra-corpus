---
plane: Fabric
spotultra_id: "102"
operation_id: Workloads_ListWorkloadAssignments
capability: workloads/workload-assignments/list
method: GET
path: /v1/admin/workloads/assignments
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 102 — Workloads_ListWorkloadAssignments

## Use this when

- The tenant needs a full inventory of which workloads are assigned to which capacities, workspaces, or the tenant as a whole.
- An administrator wants to confirm exactly where one particular workload has been assigned across the organization before making a change to it.
- An administrator needs to see every capacity that has a given workload assigned to it, to plan capacity-level rollout or cleanup.
- An administrator needs to see every workspace that has a given workload assigned to it, to understand its blast radius.
- An administrator wants to check whether a workload is assigned at the tenant level, meaning it is available across the whole organization rather than to selected capacities or workspaces.
- Compliance or governance reporting requires an auditable list of all active workload assignments in the tenant.
- An administrator is troubleshooting unexpected workload availability and needs to see the concrete assignment records driving it, rather than just which workloads exist.
