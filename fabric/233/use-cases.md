---
plane: Fabric
spotultra_id: "233"
operation_id: Items_UpdateDigitalTwinBuilderFlow
capability: ontologies/digital-twin-builder-flow/update
method: PATCH
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows/{digitalTwinBuilderFlowId}
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 233 — Items_UpdateDigitalTwinBuilderFlow

## 1. Renaming an auto-generated on-demand flow

A Digital Twin Builder item automatically created an on-demand flow with a generic name, and the team wants something more descriptive of its role. The caller updates the flow's `displayName` to reflect its actual purpose, without touching anything about how it executes.

## 2. Documenting a flow's purpose after the fact

A flow was created quickly during setup without a description, and now a teammate wants to understand what it's for at a glance. The caller sets the flow's `description` to explain which mapping or contextualization operations it supports.

## 3. Correcting a naming mistake

A flow was created with a misspelled or outdated display name, and it needs to be fixed so it doesn't confuse anyone browsing the workspace. The caller issues an update with the corrected `displayName`, leaving the flow's ID, parent reference, and pipeline logic unchanged.
