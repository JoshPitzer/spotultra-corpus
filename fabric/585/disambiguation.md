---
plane: Fabric
spotultra_id: "585"
operation_id: Items_BindSemanticModelConnection
capability: semantic-models/semantic-model/bind-connection
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/bindConnection
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 585 — Items_BindSemanticModelConnection

## Commonly confused with

### Fabric 580 — Items_ListSemanticModels

Lists the semantic models in a workspace rather than binding a connection to one specific model's data source reference.

Choose Fabric 580 when: the goal is to see which semantic models exist.
Choose this operation when: a specific, already-identified semantic model's data source reference needs to be bound (or unbound) to a connection.

### Fabric 581 — Items_CreateSemanticModel

Creates a brand-new semantic model rather than binding a connection to a data source reference on an existing one.

Choose Fabric 581 when: no matching semantic model exists yet and one needs to be created.
Choose this operation when: the semantic model already exists and its data source reference needs to be bound to a connection.

### Fabric 583 — Items_GetSemanticModel

Reads the semantic model's basic properties (display name, description, folder, sensitivity label) without touching its connection bindings.

Choose Fabric 583 when: only the semantic model's basic properties need to be read.
Choose this operation when: a data source reference needs to be bound or unbound from a connection.

### Fabric 584 — Items_UpdateSemanticModel

Updates only the semantic model's `displayName` and `description` — a completely different, non-overlapping field set from this operation, which manages the data source connection binding instead.

Choose Fabric 584 when: the semantic model needs a new name or description.
Choose this operation when: the semantic model's data source reference needs to be pointed at (or cleared from) a specific connection.

### Fabric 582 — Items_DeleteSemanticModel

Removes the semantic model entirely rather than changing which connection its data source reference points to.

Choose Fabric 582 when: the semantic model needs to be removed altogether.
Choose this operation when: the semantic model should keep existing, with its data source connection bound or unbound.

### Fabric 586 — Items_GetSemanticModelDefinition

Retrieves the semantic model's full internal definition (its TMDL/TMSL parts), a different resource than the connection binding this operation manages.

Choose Fabric 586 when: the goal is to read the semantic model's tables, measures, and relationships.
Choose this operation when: the goal is to bind or unbind a data source reference to a connection.

### Fabric 587 — Items_UpdateSemanticModelDefinition

Overrides the semantic model's full internal definition, a different resource than the connection binding this operation manages.

Choose Fabric 587 when: the semantic model's tables, measures, or relationships need to change via a new definition.
Choose this operation when: only the data source connection binding needs to change, not the definition itself.
