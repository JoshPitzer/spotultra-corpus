---
plane: Fabric
spotultra_id: "585"
operation_id: Items_BindSemanticModelConnection
capability: semantic-models/semantic-model/bind-connection
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/bindConnection
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 585 — Items_BindSemanticModelConnection

## 1. Promoting a semantic model to production

A semantic model deployed to a production workspace via CI/CD needs its SQL data source reference pointed at the production database connection rather than the development one used in testing. The pipeline calls this operation to bind the reference to the correct connection.

## 2. Switching from a personal gateway to a shared gateway

A semantic model was originally bound to a data source through a personal on-premises gateway during initial setup. As the model moves into shared team use, an admin rebinds the same data source reference to a shareable gateway connection instead.

## 3. Clearing a stale connection binding

A semantic model's original data source connection was deleted, leaving a broken binding. The owner calls this operation with `connectivityType` set to `None` to unbind the stale reference before binding it to a replacement connection.
