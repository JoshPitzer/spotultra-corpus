---
plane: Fabric
spotultra_id: "417"
operation_id: BackgroundJobs_CreateRefreshMaterializedLakeViewsSchedule
capability: lakehouse/materialized-lake-view-schedules/create
method: POST
path: /v1/workspaces/{workspaceId}/lakehouses/{lakehouseId}/jobs/refreshMaterializedLakeViews/schedules
host: api.fabric.microsoft.com
is_write: true
document: use-cases
---

# Fabric 417 — BackgroundJobs_CreateRefreshMaterializedLakeViewsSchedule

## 1. Turning on nightly refreshes for a new lakehouse pipeline

A data engineering team has just finished building a materialized lake view lineage in a lakehouse and wants it to stay current without anyone manually re-running it. They register a daily schedule with a start and end date, so the lineage refreshes automatically once a day going forward. This operation is the right call because it registers the recurring cadence itself, not a one-off refresh.

## 2. Automating schedule setup from a deployment pipeline

An engineer is scripting the provisioning of a new lakehouse environment and wants the materialized lake view refresh schedule created as part of that automation, using a service principal rather than a signed-in user. They call this operation with the desired configuration and execution definition ID so the schedule exists as soon as the environment is stood up. This operation fits because it is the entry point for bringing a schedule into existence, and it supports service principal identities.

## 3. Setting up an interval-based refresh for a fast-changing dataset

A team's source data changes every few hours, so once-a-day refreshes aren't tight enough. They create a Cron-style schedule with a short interval in minutes so the materialized lake view lineage stays close to real time. This operation is appropriate because it is where the schedule's type and interval are first defined, before any later update is possible.
