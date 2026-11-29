---
plane: Fabric
spotultra_id: "411"
operation_id: Items_CreateLakehouse
capability: lakehouse/lakehouse/create
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 411 — Items_CreateLakehouse

## 1. Standing up a new lakehouse for a project

A team is starting a new analytics project and needs somewhere in the workspace to land raw and curated data. Creating a lakehouse with a descriptive display name and description gives the team its OneLake tables and files paths right away, ready to receive data.

## 2. Creating a schema-enabled lakehouse

A data engineer wants the new lakehouse to support schema-qualified tables from the start rather than retrofitting that later. Passing the schema-enabling creation payload when the lakehouse is created produces a lakehouse whose tables are organized under named schemas from day one.

## 3. Cloning a known configuration into a new lakehouse

An engineer has a lakehouse definition — shortcuts, data access roles, and metadata — that worked well elsewhere and wants a new lakehouse in another workspace set up the same way. Supplying that definition as part of the create request produces a new lakehouse that already has the shortcuts and access roles in place, without configuring each one by hand afterward.
