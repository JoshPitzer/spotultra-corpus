---
plane: Fabric
spotultra_id: "229"
operation_id: Items_ListDigitalTwinBuilderFlows
capability: ontologies/digital-twin-builder-flow/list
method: GET
path: /v1/workspaces/{workspaceId}/digitalTwinBuilderFlows
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 229 — Items_ListDigitalTwinBuilderFlows

## 1. Checking for existing flows before scheduling new work

A workspace administrator is about to set up a new scheduled mapping operation for a digital twin builder and wants to first confirm whether a suitable flow already exists under that Digital Twin Builder item, rather than creating a duplicate. Listing the workspace's flows shows the existing display names and their parent Digital Twin Builder references, making it clear whether reuse is possible.

## 2. Finding a flow's ID for a follow-up call

A caller knows a flow's display name but not its ID, and needs the ID to read its properties or trigger a definition retrieval next. Listing the workspace's Digital Twin Builder Flows returns each flow's `id` alongside its `displayName`, giving the caller what they need to target the right item in a subsequent call.

## 3. Auditing which flows belong to which Digital Twin Builder

A tenant reviewer wants to understand how many Digital Twin Builder Flow items exist in a workspace and which Digital Twin Builder item each one supports, as part of a cleanup or governance pass. Listing the flows surfaces each one's `properties.digitalTwinBuilderItemReference`, showing the parent relationship for every flow at once.
