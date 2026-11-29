---
plane: Fabric
spotultra_id: "279"
operation_id: Items_CreateEventhouse
capability: eventhouse/eventhouse/create
method: POST
path: /v1/workspaces/{workspaceId}/eventhouses
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 279 — Items_CreateEventhouse

## 1. Standing up a home for a new real-time telemetry stream

A team is about to onboard a new source of streaming telemetry and needs a place in Fabric to ingest and query it. Creating an eventhouse gives them a new item with its own query and ingestion endpoints, ready to host the KQL databases the stream will feed.

## 2. Provisioning an eventhouse with a guaranteed minimum consumption level

An operations team is setting up a highly time-sensitive monitoring system and wants the underlying eventhouse to always stay available at a chosen minimum consumption level rather than scaling to zero. Setting the creation payload's minimum consumption units at creation time establishes that guarantee from the start.

## 3. Recreating an eventhouse from an exported definition

A person has a previously exported eventhouse definition and wants to bring it into a different workspace as a new item, preserving its structure. Supplying that definition on creation produces a new eventhouse built from those definition parts rather than starting from a blank one.
