---
plane: Fabric
spotultra_id: "295"
operation_id: Topology_PauseEventstream
capability: eventstream/topology/pause
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/pause
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 295 — Topology_PauseEventstream

## Use this when

- You need to stop an entire eventstream right now — every supported source and destination it has, together, not just one destination or one source.
- You are about to perform maintenance on a downstream system and want the eventstream feeding it to stop processing until the work is done.
- You want to temporarily halt an eventstream to control cost or resource usage without deleting or reconfiguring it.
- You are troubleshooting a data-quality issue and want to freeze an eventstream's activity while you investigate.
- You need to stop an eventstream ahead of a planned change to its sources, destinations, or operators so nothing is running mid-edit.
- You want to pause an eventstream so it can be resumed later from the same point, rather than tearing it down.
