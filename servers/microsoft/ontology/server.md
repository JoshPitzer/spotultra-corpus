Reads one Fabric ontology, set in `context` (business entities, their properties and rules, bound to OneLake data), and answers questions from it. Read-only.

Use instead: `spotultra/api-operations` to create or change an ontology; `microsoft/fabric-iq` or `microsoft/powerbi` for semantic models.

Needs `Item.ReadWrite.All` and `Item.Execute.All` when signed in with the user's own Entra app.

## Tools

| Tool | Use it to |
|---|---|
| `list_ontology_entities` | See entity types, their properties and backing tables. |
| `list_ontology_rules` | See business rules and the entities they use. |
| `ask_ontology` | Get an answer, or a query, for a business question. |

## Tool parameters

For a tool's full details, call `spotultra_search` with `{"mode":"servers","server_id":"microsoft/ontology","tool":"<tool name>"}`.

- `ask_ontology`: `request`
- `list_ontology_rules`: `entityNames`
- `list_ontology_entities`: `entityName`

## Across tools

- Find the `context` IDs with `microsoft/fabric-core` `search_catalog` `{"search":"<name words>","filter":"Type eq 'Ontology'"}`: `itemId` is `value[].id`, `workspaceId` its `value[].hierarchy.workspace.id`.
- Read the entities and rules first to use the ontology's own names in questions.
- Each `ask_ontology` call stands alone: earlier questions are not remembered.
