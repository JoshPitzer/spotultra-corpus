---
plane: Fabric
spotultra_id: "101"
operation_id: Workloads_ListWorkloads
capability: workloads/workloads/list
method: GET
path: /v1/admin/workloads
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 101 — Workloads_ListWorkloads

## Use this when

- The tenant administrator wants to see the full catalog of workload types published and available in the tenant.
- The administrator needs to find out which workloads are currently not assigned anywhere, so they can decide whether to assign or retire them.
- The administrator wants to confirm which workloads are already assigned at the tenant scope, available to everyone in the organization.
- The administrator is auditing which workloads exist before deciding how broadly to roll a given workload out.
- The administrator wants a quick count of how many capacities and workspaces each workload is currently reaching, without pulling the full assignment list.
- The administrator is checking whether a newly published partner or ISV workload has shown up in the tenant's workload catalog yet.
