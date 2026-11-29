---
plane: Fabric
spotultra_id: "241"
operation_id: Items_GetDigitalTwinBuilderDefinition
capability: ontologies/digital-twin-builder/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/digitaltwinbuilders/{digitaltwinbuilderId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 241 — Items_GetDigitalTwinBuilderDefinition

## Use this when

- You need to see the actual ontology model content — entity types, mappings, relationships — packaged inside a Digital Twin Builder item's definition.
- You're exporting a Digital Twin Builder item's definition to back it up or move it to another workspace.
- You want to inspect the definition parts and `.platform` metadata of an item before making changes to it.
- You need to compare the current definition of a Digital Twin Builder item against a known-good version.
- You want to retrieve the definition in a specific format using the `format` query parameter.
- You're building tooling that reads and reconstructs a Digital Twin Builder item's full ontology content programmatically.
