---
plane: Fabric
spotultra_id: "372"
operation_id: JobScheduler_CreateItemSchedule
capability: fabric-items/job-schedules/create
method: POST
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/{jobType}/schedules
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 372 — JobScheduler_CreateItemSchedule

## 1. Setting up a nightly data refresh

A data analyst wants a semantic model to refresh every night without anyone manually kicking it off. Creating a Daily schedule with a fixed time and time zone means the refresh happens automatically going forward.

## 2. Automating a recurring pipeline run

A data engineer needs a data pipeline to run every Monday, Wednesday, and Friday morning to keep downstream reports current. Creating a Weekly schedule with those weekdays and a start time sets up the recurring run without manual intervention.

## 3. Running a periodic job on a fixed interval

An operations team wants a job to run every few hours around the clock rather than on a specific daily time. Creating a Cron-type schedule with the desired interval in minutes sets up that recurring cadence.
