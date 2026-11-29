---
plane: Fabric
spotultra_id: "254"
operation_id: Items_CancelPublishEnvironment
capability: spark/environment/cancel-publish
method: POST
path: /v1/workspaces/{workspaceId}/environments/{environmentId}/staging/cancelPublish
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 254 — Items_CancelPublishEnvironment

## 1. Stopping a publish triggered by mistake

An engineer accidentally triggers a publish on the wrong environment and needs to stop it before the staged changes go live. Calling this operation cancels the in-progress publish, moving its state to Cancelled.

## 2. Halting a stuck or long-running publish

A publish operation has been running far longer than expected and the team suspects it's stuck. Cancelling it lets them stop waiting and investigate or retry with a corrected definition.

## 3. Aborting a publish to fix a bad staged definition

After starting a publish, someone realizes the staged definition has an error and needs to fix it before the change goes live. Cancelling the running publish stops it so the definition can be corrected and republished.
