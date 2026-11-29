---
plane: PowerBI
spotultra_id: "23"
operation_id: Dataflows_ExportDataflowAsAdmin
capability: tenant-inventory-audit/admin-dataflows/export
method: GET
path: /v1.0/myorg/admin/dataflows/{dataflowId}/export
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 23 — Dataflows_ExportDataflowAsAdmin

## Use this when

- You're a tenant administrator and already know a dataflow's ID, and need its complete definition exported to a JSON file, anywhere in the tenant.
- You need a backup copy of a dataflow's full model definition before it is changed or removed, without needing personal access to that dataflow.
- You're migrating or re-creating a dataflow in another workspace and need its exact underlying definition.
- You need to inspect a dataflow's full model contents in detail, beyond what a metadata listing exposes, for a dataflow anywhere in the organization.
