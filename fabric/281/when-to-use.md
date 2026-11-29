---
plane: Fabric
spotultra_id: "281"
operation_id: Items_GetEventhouse
capability: eventhouse/eventhouse/get
method: GET
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 281 — Items_GetEventhouse

## Use this when

- You already know an eventhouse's ID and want its current properties.
- You need an eventhouse's query or ingestion service URI to connect to it.
- You want to confirm an eventhouse's display name, description, or sensitivity label before acting on it.
- You need the list of KQL databases attached to a specific eventhouse.
- You want to check an eventhouse's current minimum consumption setting.
- You're verifying that a specific eventhouse still exists and is accessible before proceeding with another task.
