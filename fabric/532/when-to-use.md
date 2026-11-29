---
plane: Fabric
spotultra_id: "532"
operation_id: Items_GetOntologyDefinition
capability: ontologies/ontology/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/ontologies/{ontologyId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 532 — Items_GetOntologyDefinition

## Use this when

- You need to see the entity types, properties, and relationships that make up an ontology's actual content.
- You want to export an ontology's definition so it can be reviewed, backed up, or migrated elsewhere.
- You're comparing two ontologies' definitions to see how their entity types differ.
- You want to read an ontology's definition before overwriting it, to preserve or diff against the current content.
- An automated pipeline needs to pull an ontology's definition parts for processing.
