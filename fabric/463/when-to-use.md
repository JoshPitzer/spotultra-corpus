---
plane: Fabric
spotultra_id: "463"
operation_id: Mirroring_GetMirroringStatus
capability: mirroring/mirrored-database/get-mirroring-status
method: POST
path: /v1/workspaces/{workspaceId}/mirroredDatabases/{mirroredDatabaseId}/getMirroringStatus
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 463 — Mirroring_GetMirroringStatus

## Use this when

- I want to know whether a mirrored database is currently running, paused, or stopped.
- I just started or stopped mirroring on a database and want to confirm the change took effect.
- I'm checking whether a mirrored database's initial setup has finished so I know it's ready to be started.
- I need to see if a mirrored database's mirroring has hit an error.
- I'm monitoring a mirrored database's health and want its current overall mirroring state at a glance.
- I want to confirm mirroring is actively running before relying on the mirrored data being current.
