---
plane: Fabric
spotultra_id: "100"
operation_id: Users_ListAccessEntities
capability: user-access/user-access/list-access-entities
method: GET
path: /v1/admin/users/{userId}/access
host: api.fabric.microsoft.com
is_write: false
document: use-cases
---

# Fabric 100 — Users_ListAccessEntities

## 1. Reviewing a departing employee's full access footprint

Before offboarding an employee, a Fabric administrator needs a complete picture of every item across Fabric and Power BI the employee can currently access, so nothing is missed when access is revoked. This operation returns that full list of items and the exact permissions the employee holds on each one.

## 2. Investigating unusual access during a security review

A security team flags a user account for review and needs to see exactly which lakehouses, notebooks, reports, and other items that account can reach, and what it's allowed to do with each. Listing the user's access entities, optionally filtered to a suspicious item type, gives the reviewer that detail in one call.

## 3. Automating a periodic access-compliance scan

A governance tool run under a service principal periodically checks what each user in the tenant can access across all Fabric and Power BI item types, to detect access drift against policy. Paging through this operation's results for each user provides the raw data the scan needs.
