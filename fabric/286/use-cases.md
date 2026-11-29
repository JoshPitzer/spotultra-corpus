---
plane: Fabric
spotultra_id: "286"
operation_id: Items_CreateEventstream
capability: eventstream/eventstream/create
method: POST
path: /v1/workspaces/{workspaceId}/eventstreams
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 286 — Items_CreateEventstream

## 1. Standing up a new real-time ingestion point

A team is starting a project that needs to ingest live events into Fabric and there is no eventstream item yet for it. Creating an eventstream in the target workspace, with a clear display name and description, gives the team the item they need to start configuring sources and destinations.

## 2. Bootstrapping an eventstream with a ready-made configuration

An engineer has an eventstream definition already worked out — its sources, transformations, and destinations — and wants the new item to come into existence already configured rather than empty. Supplying the definition as part of the creation request produces a fully set-up eventstream in one step.

## 3. Organizing new eventstreams into a specific folder

A workspace uses folders to keep item types organized, and a new eventstream needs to land in a particular folder rather than the workspace root. Specifying the folder ID at creation time places the new eventstream exactly where it belongs from the start.
