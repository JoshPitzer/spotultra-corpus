---
plane: Fabric
spotultra_id: "224"
operation_id: BackgroundJobs_ScheduleExecute
capability: dataflows/dataflow-jobs/schedule-execute
method: POST
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/jobs/execute/schedules
host: api.fabric.microsoft.com
is_write: true
document: when-to-use
---

# Fabric 224 — BackgroundJobs_ScheduleExecute

## Use this when

- You want a dataflow's query execution to run automatically on a recurring cadence instead of being triggered by hand each time.
- You need the dataflow's output refreshed every N minutes, hours, or days on an ongoing schedule.
- You want a dataflow to run daily at specific times, on chosen weekdays, or on a monthly pattern (a fixed date or an ordinal weekday) without manual intervention.
- You want to set up a time-bounded recurring run, with a defined start and end date, so the schedule stops firing automatically after a known point.
- You want to register a new schedule while leaving it initially disabled, to activate later.
- You are setting up automation for a dataflow and are prepared to work within Preview-status limitations, including a maximum of 20 schedules per dataflow.
