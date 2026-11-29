---
plane: Fabric
spotultra_id: "585"
operation_id: Items_BindSemanticModelConnection
capability: semantic-models/semantic-model/bind-connection
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/bindConnection
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 585 — Items_BindSemanticModelConnection

## Use this when

- You've deployed a semantic model whose definition references a data source, and you need to point that reference at a specific connection and gateway before it can refresh.
- You're promoting a semantic model from one environment to another and need to rebind its data source reference to the target environment's connection.
- You need to switch a semantic model's data source reference from one connectivity type to another, such as moving from a personal on-premises gateway to a shareable cloud connection.
- You want to clear an existing connection binding on a semantic model by unbinding it (setting connectivity type to `None`).
- You already own the semantic model and need to manage its data source connection directly, separate from renaming it or changing its definition.
