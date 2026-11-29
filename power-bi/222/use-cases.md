---
plane: PowerBI
spotultra_id: "222"
operation_id: Goals_(Preview)_Get
capability: scorecards-goals/goals/list
method: GET
path: /v1.0/myorg/groups/{groupId}/scorecards({scorecardId})/goals
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 222 — Goals_(Preview)_Get

## 1. Populating a scorecard's goal dashboard

Someone building a view of a scorecard wants to show every goal it contains — names, dates, hierarchy, and rank — without querying each goal one at a time. Listing the scorecard's goals with `$expand=goalValues,aggregations` returns everything needed to render the dashboard in one call.

## 2. Auditing a scorecard's goal hierarchy before reorganizing it

Before restructuring a scorecard's parent-child goal tree, an owner wants to see how every existing goal is currently nested and ranked. Listing all goals surfaces each goal's `parentId`, `level`, and `rank` so the current structure is clear before changes are made.

## 3. Checking status-rule coverage and permissions across all goals

A scorecard owner wants to know which goals already have status rules defined and what access level the caller holds on each, before deciding which goals need attention. Listing the scorecard's goals returns `hasStatusRules` and `permissions` for every goal in a single pass.
