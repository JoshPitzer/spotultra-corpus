---
plane: Fabric
spotultra_id: "585"
operation_id: Items_BindSemanticModelConnection
capability: semantic-models/semantic-model/bind-connection
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/bindConnection
host: api.fabric.microsoft.com
is_write: true
document: what-it-does
---

# Fabric 585 — Items_BindSemanticModelConnection

## Operation

POST `/v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/bindConnection` — Fabric plane, `api.fabric.microsoft.com`.

## What it does

Binds one of a semantic model's data source references to a specific Fabric connection, using Fabric's modern workspace-item REST API. A semantic model's definition can reference data sources (for example, a SQL database) without specifying exactly which stored connection and gateway to use at runtime; this operation supplies that missing link by associating the data source reference with a connection object, a connectivity type (cloud, on-premises gateway, virtual network gateway, or automatic), and connection details such as the target path.

The same API can also unbind a reference by submitting a `connectivityType` of `None`, clearing the association rather than setting one. Only one data source reference is bound or unbound per call — the API doesn't support binding several references in bulk, so a semantic model with multiple data source references needs one bindConnection request per reference.

This is a distinct action from updating the semantic model's basic metadata: it touches the model's data source connection binding, not its `displayName` or `description`, which are the only fields the update operation exposes.

## What it returns or changes

Changes which connection (and connectivity type) a semantic model's data source reference resolves to at runtime — or clears that binding entirely when unbinding. The response is 200 OK with no body.

## Who can call it and at what scope

Scoped to a single semantic model within a single workspace, both identified in the path. The caller must be the *owner* of the semantic model — a stricter requirement than the plain read/write permission needed for the basic update operation. The required delegated scope is `SemanticModel.ReadWrite.All` or `Item.ReadWrite.All`. Supported identities are Microsoft Entra users, service principals, and managed identities.

## Limitations

Bulk binding isn't supported; each data source reference requires its own bindConnection call. If the semantic model doesn't exist, the call returns `ItemNotFound`; an invalid binding request returns `InvalidRequest`. A 429 response includes a `Retry-After` header.
