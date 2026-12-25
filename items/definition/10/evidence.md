# Item definition 10: digital-twin-builder-flow

## Source

- [Digital twin builder flow definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/digital-twin-builder-flow-definition): the parts, and the members of `definition.json`.
- [Digital twin builder definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/digital-twin-builder-definition): the operations of a builder and their IDs.
- [Manage entity types and mappings](https://learn.microsoft.com/fabric/real-time-intelligence/digital-twin-builder/model-manage-mappings): the order of the mappings.
- [Digital twin builder flow](https://learn.microsoft.com/fabric/real-time-intelligence/digital-twin-builder/concept-flows): the on-demand flow made with a builder.

## Service behaviour

Tested on 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with creates, updates and reads of the definition. Five operations were run from the portal through the on-demand flow. No flow with its own operations has run.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| A builder may already have an on-demand flow | The source says every builder gets one. Fabric made it only for a builder created without a definition |
| A new on-demand flow takes the place of the old | The source says a builder has only one. Fabric accepted a second. For two builders the first flow then read `IsOnDemand` false and the second true |
| A builder needs its on-demand flow | Not in the source. For a builder made with a definition, a flow with operations was accepted, and reading its definition failed. Naming the operations and removing a filter did not help. Once the builder had an on-demand flow, the same flows were read, as sent |
| `IsOnDemand` cannot change | Updates from false to true and from true to false succeeded and changed nothing, also when they changed `OperationIds` |
| `OperationIds` come from the builder | IDs of mappings and contextualizations in the builder's definition were accepted. An ID of no operation was refused |
| An operation is in one flow only | Not in the source. When a flow was created or updated with an operation of another flow, the other flow lost it, without a message |
| `OperationIds` with `IsOnDemand` true | The source says none are assigned. Fabric accepted and stored them. The entry keeps the source's `[]` |
| `DigitalTwinBuilderId` cannot change | An update that named another builder succeeded and changed nothing |
| The builder is in the same workspace | With a builder of another workspace the create succeeded, and the definition could not be read: the flow had no builder |
| No `definition.format` | `JSON` was refused with `InvalidDefinitionFormat`, on create and on update |
| The job API cannot start a flow | Not in the source. Runs started in the portal show the job type `ExecuteOperations`. The job API refused that type and every other one tried with `InvalidJobType`, for an on-demand flow with an operation too |
| A create needs its builder | A create with only a name was refused with `BadArtifactCreateRequest`. One that named the builder in `creationPayload` instead of a definition made a flow with `OperationIds` `[]` and `IsOnDemand` false |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| The part and its three members are required | Without the part under its name, or without one of the members, the create ended in an internal error and made no item |
| `DigitalTwinBuilderId` | An ID of no item was refused with `ItemNotFound` |
| `OperationIds` can be `[]` | Accepted with `IsOnDemand` true and false |
| An update replaces `OperationIds` | A flow with four operations, updated with one, kept that one |

### Confirmed by a run

| Entry | Result |
| --- | --- |
| An on-demand flow has `OperationIds` `[]` | Single operations of the builder, chosen in the portal, ran through such a flow and completed with the rows expected |

### Not tested

- A run of a flow that is not on-demand, or on a schedule.
- One flow with both kinds of mapping for an entity type. The source says that a flow runs its mappings before its contextualizations, that a failed operation cancels those after it, and that a type's `NonTimeSeries` mapping must have run before its `TimeSeries` mapping. It does not say whether one flow can hold both. To test: run such a flow on a builder that has not run.
- What the portal does with a builder that has no on-demand flow. No rule depends on it.

## Decisions

- `.platform` is left out. No create or update needed it.
- That a flow is deleted with its builder is left out: it does not affect what a client sends.
- The rule about the on-demand flow stands under `on_create`: an update ignores `IsOnDemand`.
