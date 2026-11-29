---
plane: Fabric
spotultra_id: "527"
operation_id: Items_ListOntologies
capability: ontologies/ontology/list
method: GET
path: /v1/workspaces/{workspaceId}/ontologies
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 527 — Items_ListOntologies

## Use this when

- You want to see every Ontology item that currently exists in a specific Fabric workspace.
- You're building an inventory or catalog of the ontologies available to your team in a workspace.
- You need to find an ontology's ID before working with it further, and you only know the workspace it lives in.
- You want to narrow the results to the ontologies inside one particular folder of the workspace, rather than the whole workspace.
- You're a service principal running an automated scan of a workspace's ontology items.
- The workspace has enough ontologies that you need to page through results using a continuation token.
