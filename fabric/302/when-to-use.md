---
plane: Fabric
spotultra_id: "302"
operation_id: Items_UpdateEventstreamDefinition
capability: eventstream/eventstream/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 302 — Items_UpdateEventstreamDefinition

## Use this when

- I need to change the sources, transformations, or destinations inside an existing eventstream.
- I've reworked an eventstream's configuration elsewhere and need to push the full new definition to replace what's there now.
- I want to redeploy a corrected eventstream definition after fixing a problem in its structure.
- I'm promoting a tested eventstream configuration from one environment and need to apply it as the definition of the target eventstream.
- I need to overwrite an eventstream's entire internal configuration with a new version.
- I want the item's metadata refreshed from the `.platform` file at the same time its definition is replaced.
