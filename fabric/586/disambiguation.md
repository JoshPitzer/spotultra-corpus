---
plane: Fabric
spotultra_id: "586"
operation_id: Items_GetSemanticModelDefinition
capability: semantic-models/semantic-model/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/semanticModels/{semanticModelId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 586 — Items_GetSemanticModelDefinition

## Commonly confused with

### Fabric 583 — Items_GetSemanticModel

Retrieves the semantic model's basic properties — display name, description, folder, sensitivity label — not its internal TMDL/TMSL definition, and it requires only *read* permission and uses GET rather than POST.

Choose Fabric 583 when: only the item's basic metadata is needed, such as its display name or sensitivity label.
Choose this operation when: the full model definition — tables, measures, relationships — is needed.

### Fabric 587 — Items_UpdateSemanticModelDefinition

Writes a new definition to the semantic model rather than reading the current one.

Choose Fabric 587 when: the semantic model's tables, measures, or relationships need to change via a new definition.
Choose this operation when: only reading the current definition is needed, with no changes intended.

### Fabric 585 — Items_BindSemanticModelConnection

Binds or unbinds the semantic model's data source reference to a connection — a different resource than the definition payload this operation returns.

Choose Fabric 585 when: a data source reference needs to be pointed at (or cleared from) a specific connection.
Choose this operation when: the goal is to read the model's own internal definition content.

### Fabric 580 — Items_ListSemanticModels

Lists semantic models and their basic properties across a workspace, rather than returning one model's internal definition.

Choose Fabric 580 when: the goal is to see which semantic models exist and their basic properties.
Choose this operation when: the goal is to read one specific semantic model's full definition.

### Fabric 581 — Items_CreateSemanticModel

Creates a new semantic model (which requires supplying a definition up front) rather than reading the definition of one that already exists.

Choose Fabric 581 when: no matching semantic model exists yet and one needs to be created with a definition.
Choose this operation when: the semantic model already exists and its current definition needs to be read.

### Fabric 584 — Items_UpdateSemanticModel

Changes the semantic model's basic `displayName`/`description` properties, not its internal definition.

Choose Fabric 584 when: only the display name or description needs to change.
Choose this operation when: the goal is to read the model's full internal definition.

### Fabric 582 — Items_DeleteSemanticModel

Removes the semantic model entirely rather than reading its definition.

Choose Fabric 582 when: the semantic model needs to be removed altogether.
Choose this operation when: the semantic model should keep existing and its current definition needs to be read.
