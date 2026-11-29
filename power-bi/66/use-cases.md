---
plane: PowerBI
spotultra_id: "66"
operation_id: Apps_GetApp
capability: apps/installed-apps/get-app
method: GET
path: /v1.0/myorg/apps/{appId}
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 66 — Apps_GetApp

## 1. Confirming an app is still installed

A person has an app id saved from earlier and wants to verify the app is still installed for their account and see its current description. Looking up the single app by id returns its current metadata directly.

## 2. Showing details for one app in a UI

Someone building a details pane for one app already knows its id, perhaps because a person clicked it in a list, and wants to display its name, publisher, and last-updated date without re-fetching every installed app.

## 3. Re-checking an app's publisher before trusting it

A person wants to confirm who published a specific app before opening its dashboards or reports, using only the app's id they already have on hand.
