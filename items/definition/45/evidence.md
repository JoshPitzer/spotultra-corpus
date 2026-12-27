# Item definition 45: policy-set

## Source

- [PolicySet definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/policyset-definition): the parts, the members of `policySet.json`, which are required, and their allowed values.
- [PolicySet definition schema 1.0.0](https://github.com/microsoft/json-schemas/blob/main/fabric/item/policySet/definition/1.0.0/schema.json), linked from the article: the same members and rules.
- [Allow item creation](https://learn.microsoft.com/en-us/fabric/governance/fabric-policies-item-creation) and [Allow external data sharing](https://learn.microsoft.com/en-us/fabric/governance/fabric-policies-external-data-sharing): the scope of each policy, its target properties, the form and number of the values, how conditions and rules combine, and that an action no rule matches is blocked. The article leaves the target properties and values to the policy platform.
- [Policies overview](https://learn.microsoft.com/en-us/fabric/governance/fabric-policies-overview): a policy has no effect until it is activated, which is a separate step, and its scope cannot be changed.
- `tools/sources/authoring/policy-sets/actions/policy-set.json` (spec copy): the values of `scope.type`, which the article also leaves to the platform.
- [Allow workspace settings editing](https://learn.microsoft.com/en-us/fabric/governance/fabric-policies-edit-workspace-settings) and `tools/sources/authoring/policy-sets/actions/policy-rules.json` (spec copy): read for comparison only.

## Service behaviour

Tested on 2026-12-23 and 2026-12-24 (UTC) in a development tenant, with the tenant setting for policies on and a capacity outside the regions the overview excludes. No policy set was activated.

### Definitions were refused for this item type

No definition could be stored or read, so no rule of the entry has been confirmed in a definition.

| Request | Result |
| --- | --- |
| Create from a definition: no rules with either scope, one rule, and a scope that is not allowed | All refused with `UnsupportedItemType`, which names `PolicySet`. The valid and the invalid content got the same answer |
| The same create without rules through the generic item create (fabric/344), without `format` | Refused with `UnsupportedItemType`, so the `format` value is not the cause |
| Update from a definition | Refused with `OperationNotSupportedForItem` |
| Read the definition, with and without `format`, and before and after the set had a rule | Refused with `OperationNotSupportedForItem` |
| Create with `creationPayload.scope` instead, `Capacity` and `Tenant` | Both succeeded, without a scope ID. Each set read back as `Inactive` |

### What the policy platform accepts in a rule

Seen with the operation that creates one rule (fabric/840) in the inactive sets, not with a definition. The article leaves these checks to the platform, but whether a definition gets the same ones is not known.

| Entry | Result |
| --- | --- |
| `ItemCreation` goes with `Capacity` | Accepted there. Refused in a `Tenant` set with `UnsupportedPolicyForScope` when the rule was created, before any activation |
| At least one condition | An empty list was refused with `PropertyMinCount`. The schema allows it |
| Each condition has a different `targetProperty` | A repeated one was refused with `DuplicateConditionTargetProperty`. Not in the source |
| `effects` needs its `Allow` | An empty list was refused with `PropertyMinCount`. The schema allows it |
| Target properties of `ItemCreation` | `item.type`, `principal.groups.id` and `workspace.id` were accepted. `item.sensitivityLabel.id` was refused with `UnsupportedPropertyValue` |
| Item types by API name | `Notebook` and `DataPipeline` were accepted. `Pipeline` was refused with `UnsupportedPropertyValue` |
| Groups by ID | A name was refused with `UnsupportedPropertyValue`. An ID that was made up was accepted, so the platform does not check that the group exists |
| `AnyOf` and `NoneOf` | Both accepted, with the same property and value |
| Several conditions in one rule | Two with different target properties were accepted and stored |
| `Static` is not in the entry | Accepted with `value` true. Refused beside a `Dynamic` condition with `InvalidConditionCombination` |
| `WorkspaceSettingsEditing` is not in the entry | Accepted in a `Tenant` set and refused in a `Capacity` set |

### Not tested

These need a tenant where the service accepts definitions for `PolicySet`:

- That `policySet.json` is required and the only part needed, and the result of a wrong part path.
- `$schema`, and each required member left out.
- Every rule in the table above, in a definition.
- `ExternalDataSharing`, its target properties, the form of an email domain, and the value for an item without a sensitivity label. The contract of the rule operation does not take this policy.
- The limit of 50 values, and values outside the lists of `policy`, `operator`, and the `type` of a condition and an effect. The contract of the rule operation does not take them.
- `Static` without `value`, the only form the schema allows. The contract of the rule operation requires `value`.
- `WorkspaceSettingsEditing`, and `item.type` with `ExternalDataSharing`, which the article's example uses and the policy page does not list.
- What an update does to rules left out, and to a different scope.

These need an active policy set, which would restrict other work on the capacity or in the tenant:

- That an action no rule allows is blocked, and that nothing is blocked while a policy has no rule.
- That one matching rule is enough, and that all conditions of a rule must match.
- The effect of `AnyOf`, `NoneOf` and `Static`, and of a condition left out.
- That group membership, the workspace, the label and the recipient's domain are matched as the pages say.
- What an update of the definition does to a set that is active.

## Decisions

- The allow list note rests on the policy pages. It is in the entry because a rule written without it can block all other item creation.
- `Static` is left out. The article gives it no `value`, the platform's rule operation requires one, and both policy pages say to use `Dynamic`.
- `WorkspaceSettingsEditing` is left out. The article and the schema do not allow it.
- `item.workspace.id` is left out. The policy page describes it as the same workspace as `workspace.id`.
- The need for a condition, and for a different `targetProperty` in each, is in the entry although it was seen only with the rule operation. A definition that keeps to it also meets the schema.
- That the scope cannot be changed is left out until an update can be tested.
- The number of rules is left out. The overview gives 100 with `Tenant` and 50 with `Capacity`.
- `.platform` is left out. The article marks it as not required.
- The entry says first that definitions were refused, because a client that sees only the plan would otherwise send a request that failed every time. It names the tenant's answer as one tenant's, since the source describes the definition as supported.
