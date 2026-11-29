---
plane: Fabric
spotultra_id: "422"
operation_id: LivySessions_GetLivySession
capability: lakehouse/livy-sessions/get
method: GET
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/livySessions/{livyId}
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 422 — LivySessions_GetLivySession

## 1. Diagnosing why a specific Spark job was cancelled

A user notices a particular Spark batch job on their Lakehouse was cancelled and wants to know why. Getting the Livy session by its ID returns the `cancellationReason` field along with the rest of the job's details.

## 2. Checking the resource footprint of one known job run

An engineer needs to know exactly how much driver and executor memory and how many cores a specific, already-identified Spark session consumed, to evaluate whether resource settings need tuning. Getting the session by ID returns those exact allocation fields.

## 3. Polling a running Spark session's status

A monitoring tool that just submitted or is tracking a Spark job on a Lakehouse needs to check its current state — whether it's still in progress, has succeeded, or has failed. Getting the Livy session by its known ID returns its up-to-date state and timing information.
