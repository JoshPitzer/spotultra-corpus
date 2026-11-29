---
plane: Fabric
spotultra_id: "297"
operation_id: Topology_GetEventstreamSource
capability: eventstream/sources/get
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}
host: api.fabric.microsoft.com
is_write: false
document: when-to-use
---

# Fabric 297 — Topology_GetEventstreamSource

## Use this when

- You know which source you're interested in and want its full configuration and current status in one call.
- You want to confirm whether a specific eventstream source is currently running, paused, or has failed.
- You need to check the type-specific settings of one source — for example, which Kafka topic or Event Hub it's ingesting from.
- You want to see the input schema of a particular source before troubleshooting a data flow issue.
- You're building a status check or health dashboard that reads the state of one known source by its ID.
- You need to confirm a source's error details after being alerted that something in the eventstream isn't behaving.
