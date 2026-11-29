---
plane: PowerBI
spotultra_id: "66"
operation_id: Apps_GetApp
capability: apps/installed-apps/get-app
method: GET
path: /v1.0/myorg/apps/{appId}
host: api.powerbi.com
is_write: false
document: when-to-use
---

# PowerBI 66 — Apps_GetApp

## Use this when

- You already know an app's id and want its name, description, publisher, and last-updated date.
- You want to confirm a specific app is still installed for the signed-in account.
- You need to re-check one app's metadata after you already found its id from a broader list.
- You're refreshing the details shown for a single app in a UI without re-fetching every installed app.
