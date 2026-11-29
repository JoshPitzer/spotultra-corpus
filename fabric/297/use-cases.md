---
plane: Fabric
spotultra_id: "297"
operation_id: Topology_GetEventstreamSource
capability: eventstream/sources/get
method: GET
path: /v1/workspaces/{workspaceId}/eventstreams/{eventstreamId}/sources/{sourceId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 297 — Topology_GetEventstreamSource

## 1. Confirming a source is healthy after configuration

A data engineer just finished configuring a new Azure Event Hub source on an eventstream and wants to confirm it deployed correctly. They pull up the source by its ID and check the `status` field to make sure it reads Running rather than Failed or Warning.

## 2. Investigating why no events are arriving

Someone notices an eventstream isn't ingesting any new data and suspects one of its sources. They retrieve that specific source's record to see its current status and any populated `error` field, which tells them whether the source itself failed or is still healthy.

## 3. Reviewing a source's configuration before making a change

Before editing a source elsewhere, an administrator wants to see exactly how it's currently configured — its input schemas and type-specific settings — so they don't overwrite something unexpected.
