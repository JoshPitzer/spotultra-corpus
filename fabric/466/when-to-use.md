---
plane: Fabric
spotultra_id: "466"
operation_id: Mirroring_StopMirroring
capability: mirroring/mirrored-database/stop-mirroring
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/stopMirroring
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 466 — Mirroring_StopMirroring

## Use this when

- I need to pause replication for a mirrored database, for example during maintenance on the source system.
- I want to temporarily halt mirroring without deleting the mirrored database or its data.
- I'm decommissioning a data source and want to stop active replication before removing the mirrored database.
- I need to stop a mirrored database that's mirroring incorrectly while I investigate the problem.
- I want to pause mirroring to control cost or load before resuming it later.
