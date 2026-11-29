---
plane: Fabric
spotultra_id: "229"
operation_id: Items_ListDigitalTwinBuilderFlows
capability: ontologies/digital-twin-builder-flow/list
method: GET
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 229 — Items_ListDigitalTwinBuilderFlows

## Use this when

- I want to see which Digital Twin Builder Flow items already exist in a workspace before creating a new one.
- I need to find the ID of a particular flow so I can read, update, or delete it in a follow-up call.
- I'm auditing a workspace and want to know which flows are tied to which Digital Twin Builder item.
- I want to check whether an on-demand or scheduled flow already exists for a digital twin builder's mapping or contextualization operations.
- I need to page through all the flows in a large workspace using a continuation token.
- I want to restrict the search to a specific folder in the workspace rather than the entire item tree.
- I want a quick inventory of a workspace's flows, including their display names and descriptions, without opening each one individually.
