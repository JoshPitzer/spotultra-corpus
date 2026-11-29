---
plane: PowerBI
spotultra_id: "65"
operation_id: Apps_GetApps
capability: apps/installed-apps/list-apps
method: GET
path: /v1.0/myorg/apps
host: api.powerbi.com
is_write: false
document: use-cases
---

# PowerBI 65 — Apps_GetApps

## 1. Building a picker of a person's Power BI apps

A person building an internal tool wants to show someone every Power BI app they currently have access to through installation, so they can pick one to open. Calling this operation returns the caller's full installed-apps list with each app's name and id, which is exactly what a picker needs.

## 2. Auditing which apps are installed before drilling into content

Someone wants to check what apps show up for their account before they look at any dashboards or reports inside them. This operation gives the complete set of installed apps in one call, without needing to already know an app's id.

## 3. Finding an app's id to use in a follow-up call

A person only knows an app by its display name and needs its id to look up its dashboards or reports. Listing the installed apps returns the id alongside the name, so the right app can be identified before making a more specific call.
