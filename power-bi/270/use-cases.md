---
plane: PowerBI
spotultra_id: "270"
operation_id: Profiles_DeleteProfile
capability: tenant-identity/service-principal-profiles/delete
method: DELETE
path: /v1.0/myorg/profiles/{profileId}
host: api.powerbi.com
is_write: true
document: use-cases
---

# PowerBI 270 — Profiles_DeleteProfile

## 1. Offboarding a customer from an embedded analytics app

A customer using a multi-tenant Power BI Embedded application cancels their subscription, and the app needs to remove the service principal profile that represented them. Deleting the profile removes that isolated identity for good.

## 2. Cleaning up a profile created by mistake

A profile was created with the wrong details during testing or by an application bug, and it was never actually used to own any content. Deleting it removes the mistaken profile before it causes confusion later.

## 3. Finishing an automated deprovisioning workflow

As the final step of removing a customer's embedded analytics access, an automated workflow deletes the service principal profile tied to that customer, after their workspaces and content have already been handled. This operation performs that final cleanup step.
