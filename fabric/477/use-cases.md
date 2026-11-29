---
plane: Fabric
spotultra_id: "477"
operation_id: Items_GetMLModel
capability: ml/ml-model/get
method: GET
path: /v1/workspaces/{workspaceId}/mlModels/{mlModelId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 477 — Items_GetMLModel

## 1. Confirming a model's current description

A teammate references a model by ID in documentation and someone wants to verify its current description matches what's written. Getting the model by ID returns its up-to-date properties.

## 2. Checking a model's sensitivity label before sharing

Before sharing a model reference with another team, an owner wants to confirm what sensitivity label is currently applied. Retrieving the model by ID surfaces its `sensitivityLabel`.

## 3. Verifying a model still exists before automating against it

An automated process holds a stored model ID from an earlier run and needs to confirm the model still exists before proceeding. Calling get for that ID either returns the model's properties or an `ItemNotFound` error.
