---
plane: Fabric
spotultra_id: "367"
operation_id: JobScheduler_ListItemJobInstances
capability: fabric-jobs/item-jobs/list-instances
method: GET
path: /v1/workspaces/{workspaceId}/items/{itemId}/jobs/instances
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 367 — JobScheduler_ListItemJobInstances

## 1. Reviewing whether last night's scheduled run succeeded

A data engineer wants to confirm whether an item's scheduled job ran successfully overnight. Listing the item's job instances shows the most recent runs along with their `status`, `startTimeUtc`, and `endTimeUtc`.

## 2. Investigating a pattern of recent failures

A team notices alerts about a pipeline item failing repeatedly and wants to understand the pattern. Listing the item's job instances surfaces each recent run's `status` and `failureReason`, showing whether failures are consistent or intermittent.

## 3. Building a monitoring dashboard of item job activity

A platform team is building a dashboard that tracks how often each item's job runs, how long runs take, and whether they were scheduled or manually triggered. Listing an item's job instances, paging through with the continuation token as needed, supplies the raw run data the dashboard needs.
