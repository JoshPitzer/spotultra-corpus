---
plane: Fabric
spotultra_id: "587"
operation_id: Items_UpdateSemanticModelDefinition
capability: semantic-models/semantic-model/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: disambiguation
---

# Fabric 587 — Items_UpdateSemanticModelDefinition

## Commonly confused with

### Fabric 586 — Items_GetSemanticModelDefinition

Reads the semantic model's current definition without changing it, the inverse read of this operation's write.

Choose Fabric 586 when: only the current definition needs to be read, with no changes intended.
Choose this operation when: the definition needs to actually be replaced with a new one.

### Fabric 584 — Items_UpdateSemanticModel

Updates only the semantic model's `displayName` and `description` — a completely different, non-overlapping field set from this operation, which replaces the model's full internal definition (tables, measures, relationships).

Choose Fabric 584 when: only the display name or description needs to change.
Choose this operation when: the model's internal structure — tables, measures, relationships — needs to be replaced with a new definition.

### Fabric 585 — Items_BindSemanticModelConnection

Binds or unbinds the semantic model's data source reference to a connection — a different resource than the definition payload this operation overrides.

Choose Fabric 585 when: only the data source connection binding needs to change, not the definition itself.
Choose this operation when: the model's tables, measures, or relationships need to change via a new definition.

### Fabric 580 — Items_ListSemanticModels

Lists semantic models and their basic properties across a workspace, rather than replacing one model's internal definition.

Choose Fabric 580 when: the goal is to see which semantic models exist and their basic properties.
Choose this operation when: the goal is to replace one specific semantic model's full definition.

### Fabric 581 — Items_CreateSemanticModel

Creates a brand-new semantic model with an initial definition, rather than replacing the definition of one that already exists.

Choose Fabric 581 when: no matching semantic model exists yet and one needs to be created.
Choose this operation when: the semantic model already exists and its definition needs to be replaced.

### Fabric 583 — Items_GetSemanticModel

Reads the semantic model's basic properties (display name, description, folder, sensitivity label) rather than replacing its internal definition.

Choose Fabric 583 when: only the item's basic metadata needs to be read.
Choose this operation when: the model's internal definition needs to be replaced.

### Fabric 582 — Items_DeleteSemanticModel

Removes the semantic model entirely rather than replacing its definition.

Choose Fabric 582 when: the semantic model needs to be removed altogether.
Choose this operation when: the semantic model should keep existing, with a new definition applied.
