---
plane: PowerBI
spotultra_id: "83"
operation_id: Dashboards_AddDashboard
capability: dashboards/dashboards/create
method: POST
path: /v1.0/myorg/dashboards
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 83 — Dashboards_AddDashboard

## 1. Starting a new personal dashboard

A user wants to begin organizing a new set of visuals under a dashboard named "SalesMarketing" in their own My workspace. This operation creates the empty dashboard shell, ready for tiles to be pinned onto it.

## 2. Setting up a dashboard before a report review

Ahead of a personal review session, someone creates a fresh dashboard in My workspace to pin report visuals into one place. This operation provisions that empty dashboard by name.

## 3. Scripting personal dashboard scaffolding

A user automating their own workspace setup creates several named, empty dashboards in My workspace in sequence, each ready to receive its own set of pinned tiles later. This operation is called once per dashboard name.
