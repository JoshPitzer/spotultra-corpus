---
plane: PowerBI
spotultra_id: "216"
operation_id: Scorecards_(Preview)_Get
capability: scorecards-goals/scorecards/list
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 216 — Scorecards_(Preview)_Get

## 1. Building a scorecard picker for a workspace

An application that lets people browse goal-tracking scorecards in a workspace needs the full list of scorecards — their names, ids, and provisioning status — to populate a selection list before the user opens a specific one.

## 2. Confirming a workspace's scorecard inventory before cleanup

Someone auditing a workspace wants to know exactly how many scorecards exist and which ones are still provisioning, failed, or fully completed, so they can decide which to keep, update, or remove.

## 3. Checking that a newly created scorecard shows up

After creating a scorecard in a workspace, an administrator wants to confirm it now appears in the workspace's scorecard list with the expected name and a `provisioningStatus` of `Completed`.
