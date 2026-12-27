---
plane: Fabric
spotultra_id: "226"
operation_id: Items_UpdateDataflowDefinition
capability: dataflows/dataflow-definition/update
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 226 — Items_UpdateDataflowDefinition

## Use this when

- You have a revised set of queries or transforms and need to push them into an existing Dataflow.
- You're restoring a Dataflow's definition from a saved backup or an earlier version.
- You want to deploy a Dataflow definition built or edited outside the service (for example, in a CI/CD pipeline) into a target workspace.
- You need the Dataflow's item metadata, such as its display name, updated to match what's in a `.platform` file included with the definition.
- You're propagating an approved change to a Dataflow's mashup document or query metadata into the live item.
- You want to replace a Dataflow's current definition by sending all of its parts, without changing its sensitivity label.
