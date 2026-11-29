---
plane: Fabric
spotultra_id: "284"
operation_id: Items_UpdateEventhouseDefinition
capability: eventhouse/eventhouse/update-definition
method: POST
path: /v1/workspaces/{workspaceId}/eventhouses/{eventhouseId}/updateDefinition
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 284 — Items_UpdateEventhouseDefinition

## 1. Restoring an eventhouse from a backed-up definition

A team previously exported an eventhouse's definition and now needs to restore that exact configuration after an unintended change. Pushing the saved definition back to the eventhouse overwrites its current structure with the known-good version.

## 2. Synchronizing an eventhouse with a source-controlled configuration

A team manages its eventhouse configuration as files in a source-control repository and wants the live eventhouse to always match what's checked in. Applying the repository's definition to the eventhouse brings it back in line with the tracked version.

## 3. Applying a standardized definition across an eventhouse

An organization has a template definition it wants applied to an eventhouse to enforce consistent configuration. Overriding the eventhouse's definition with that template replaces its existing structure with the standardized one in a single call.
