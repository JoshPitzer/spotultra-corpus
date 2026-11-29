---
plane: Fabric
spotultra_id: "404"
operation_id: Items_CreateKQLQueryset
capability: kql/kql-queryset/create
method: POST
path: /v1/workspaces/{workspaceId}/kqlQuerysets
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 404 — Items_CreateKQLQueryset

## Use this when

- You want to start a new saved set of KQL queries in a Fabric workspace.
- You need to give a new KQL queryset a display name and description as you set it up.
- You want the new KQL queryset placed in a specific folder within the workspace rather than at the workspace root.
- You already have the query tabs and data source configuration ready and want to create the KQL queryset with that content included from the start.
- You need a new KQL queryset created with a specific sensitivity label applied at creation time.
- You're provisioning a fresh workspace and need to seed it with an initial KQL queryset for later use.
