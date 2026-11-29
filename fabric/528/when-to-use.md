---
plane: Fabric
spotultra_id: "528"
operation_id: Items_CreateOntology
capability: ontologies/ontology/create
method: POST
path: /v1/workspaces/{workspaceId}/ontologies
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 528 — Items_CreateOntology

## Use this when

- You need to bring a brand-new Ontology item into existence in a Fabric workspace.
- You want to create an empty-shell ontology, supplying only a display name, so it can be built out later.
- You already have a complete ontology definition (entity types, properties, relationships) ready and want to create the item with that definition in the same call.
- You're provisioning an ontology as part of an automated setup, using a service principal or managed identity.
- You need to set a sensitivity label on the ontology at the moment it's created.
- You want to give a new ontology a description alongside its display name at creation time.
