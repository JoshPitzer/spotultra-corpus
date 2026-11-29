---
plane: Fabric
spotultra_id: "337"
operation_id: Items_CreateGraphQuerySet
capability: graph/graph-queryset/create
method: POST
path: /v1/workspaces/{workspaceId}/graphQuerySets
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 337 — Items_CreateGraphQuerySet

## 1. Standing up a new graph queryset for a team

A team lead is setting up a new workspace for a graph analytics project and needs a place to store the team's saved graph queries. They call this operation with a display name and description to create an empty graph queryset that the team can start populating.

## 2. Creating a graph queryset pre-loaded with queries

An analyst has already authored a set of graph queries elsewhere and wants to bring them into Fabric in one step. They call this operation supplying the definition payload directly, so the graph queryset is created already containing the query content rather than needing a separate step to add it.

## 3. Provisioning a labeled graph queryset for sensitive data

A compliance-conscious team needs any new graph queryset touching sensitive graph data to carry the correct sensitivity label from the moment it's created. They call this operation with sensitivityLabelSettings included so the label is applied as part of creation.
