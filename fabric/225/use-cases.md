---
plane: Fabric
spotultra_id: "225"
operation_id: Items_DiscoverDataflowParameters
capability: dataflows/dataflow-parameters/discover
method: GET
path: /v1/workspaces/{workspaceId}/dataflows/{dataflowId}/parameters
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 225 — Items_DiscoverDataflowParameters

## 1. Checking what a dataflow needs before refreshing it

Someone is about to trigger a refresh of a dataflow they didn't build and doesn't want to fail on a missing required input. Pulling the parameter list first shows every parameter's name, whether it's required, its type, and its default, so they can supply the right values or confirm the defaults are acceptable before proceeding.

## 2. Building a self-service form for parameterized dataflows

A team wants end users to trigger a dataflow refresh with their own inputs — say, a manufacturer name or a date range — without knowing the dataflow's internals in advance. Discovering the parameter list dynamically lets them generate the right form fields, types, and validation on the fly instead of hard-coding them.

## 3. Confirming a dataflow is parametric before scripting parameter overrides

An engineer is writing an automation that passes parameter overrides into a dataflow run. Before doing so, they call this operation to confirm the dataflow actually has parameters defined and to get the exact parameter names and types, avoiding a failed run caused by guessing at values the dataflow doesn't expose.
