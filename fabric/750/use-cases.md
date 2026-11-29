---
plane: Fabric
spotultra_id: "750"
operation_id: Capacities_GetOverageConfiguration
capability: capacities/overage-configuration/get
method: GET
path: /v1/capacities/{capacityId}/overageConfiguration
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 750 — Capacities_GetOverageConfiguration

## 1. Checking before a change

Before raising the overage threshold, a capacity admin reads the current values with `fabric/750` and then applies the new threshold with `fabric/794`.

## 2. Auditing capacities

An administrator lists capacities with `fabric/1` and calls `fabric/750` for each one they administer to record which have overage enabled and at what threshold.

## 3. Reviewing load settings together

A capacity admin reads surge protection with `fabric/752` and overage with `fabric/750` to review how the capacity is set up for heavy use.
