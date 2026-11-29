---
plane: PowerBI
spotultra_id: "270"
operation_id: Profiles_DeleteProfile
capability: tenant-identity/service-principal-profiles/delete
method: DELETE
path: /v1.0/myorg/profiles/{profileId}
host: api.powerbi.com
is_write: true
document: when-to-use
---

# PowerBI 270 — Profiles_DeleteProfile

## Use this when

- An embedding application offboards a customer and needs to remove the service principal profile that represented that customer.
- A profile was created by mistake and needs to be cleaned up before it's ever used.
- An app is pruning profiles it created for itself that are no longer in use and don't need to be kept around.
- An automated deprovisioning workflow deletes a customer's profile as the final step after their embedded analytics access is being fully removed.
