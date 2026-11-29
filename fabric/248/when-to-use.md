---
plane: Fabric
spotultra_id: "248"
operation_id: Items_GetEnvironmentDefinition
capability: spark/environment/get-definition
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/getDefinition
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 248 — Items_GetEnvironmentDefinition

## Use this when

- You need to see the actual Spark libraries and settings packaged inside an environment's definition.
- You're exporting an environment's definition to back it up or move it to another workspace.
- You want to inspect an environment's custom library files (.jar, .py, .whl, .tar.gz) or its `.platform` metadata part before making changes.
- You need to compare the current staged definition of an environment against a known-good version.
- You want to retrieve the definition in a specific format using the `format` query parameter.
- You're building tooling that reads and reconstructs an environment's full definition content programmatically.
