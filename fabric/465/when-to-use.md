---
plane: Fabric
spotultra_id: "465"
operation_id: Mirroring_StartMirroring
capability: mirroring/mirrored-database/start-mirroring
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/startMirroring
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 465 — Mirroring_StartMirroring

## Use this when

- I have a mirrored database that's set up but not yet replicating, and I want to begin mirroring its data.
- I previously stopped mirroring on a database and now want to resume it.
- I'm bringing a new mirrored database online after confirming its SQL endpoint has finished provisioning.
- I want to restart replication for a mirrored database after resolving whatever caused it to stop.
- I'm turning on mirroring as the final step in setting up a new data source in a workspace.
