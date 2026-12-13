---
plane: Fabric
spotultra_id: "879"
operation_id: Policies_List_(beta)
capability: shares/share/list
method: GET
path: /v1/workspaces/{workspaceId}/shares/{shareId}/sharePolicies?beta=true
host: api.fabric.microsoft.com
is_write: false
document: disambiguation
---

# Fabric 879 — Policies_List_(beta)

## Commonly confused with

### Fabric 881 — Items_List_Share_Policies_(beta)

fabric/881 lists the read-only policies provisioned on the consumer side of a Share Subscription; this operation lists the producer's share policies, which the producer can change.

Choose Fabric 881 when: you are the recipient and want the policies that constrain your subscription.

### Fabric 912 — Policies_Update_(beta)

fabric/912 changes one policy, such as its expiration date.

Choose Fabric 912 when: you already have the policy ID and want to change it.

### Fabric 877 — Assets_List_(beta)

fabric/877 lists the share's assets.

Choose Fabric 877 when: you want the items the share offers.

### Fabric 878 — Recipients_List_(beta)

fabric/878 lists the share's recipients.

Choose Fabric 878 when: you want who the share is offered to.

### Fabric 786 — PolicyRules_List_Policy_Rules_(beta)

fabric/786 lists the rules of a policy set, a separate governance item for item creation and workspace settings, not share policies.

Choose Fabric 786 when: you are working with a PolicySet item.
