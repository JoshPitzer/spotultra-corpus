---
plane: Fabric
spotultra_id: "281"
operation_id: Items_GetEventhouse
capability: eventhouse/eventhouse/get
method: GET
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 281 — Items_GetEventhouse

## 1. Looking up connection endpoints for a known eventhouse

A developer already knows the ID of the eventhouse they need to connect a client application to and needs its current query and ingestion service URIs. Retrieving the eventhouse by ID returns those endpoints directly.

## 2. Confirming an eventhouse's current settings before making changes

Before updating or working with an eventhouse, someone wants to confirm its current display name, description, and minimum consumption setting. Retrieving the eventhouse's properties by ID gives a precise, up-to-date snapshot to work from.

## 3. Verifying an eventhouse still exists and is reachable

An automated process holds an eventhouse ID from an earlier step and needs to confirm the item still exists and is accessible before proceeding. Requesting the eventhouse by that ID either returns its properties or surfaces that it can no longer be found.
