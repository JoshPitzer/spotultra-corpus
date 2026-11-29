---
plane: PowerBI
spotultra_id: "23"
operation_id: Dataflows_ExportDataflowAsAdmin
capability: tenant-inventory-audit/admin-dataflows/export
method: GET
path: /v1.0/myorg/admin/dataflows/{dataflowId}/export
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 23 — Dataflows_ExportDataflowAsAdmin

## 1. Backing up a dataflow before a risky change

A Fabric administrator is about to modify a business-critical dataflow and wants a safety copy of its current definition first. This operation exports the dataflow's full model definition to a JSON file without needing personal access to the dataflow.

## 2. Recreating a dataflow in another workspace

An administrator needs to move a dataflow's exact configuration into a new workspace as part of a reorganization. Exporting the dataflow's definition through this operation provides the complete model needed to recreate it.

## 3. Investigating a dataflow's internals during troubleshooting

An administrator troubleshooting unexpected dataflow output needs to inspect its full underlying definition, not just its metadata. This operation returns the exported JSON definition for the dataflow in question, tenant-wide.
