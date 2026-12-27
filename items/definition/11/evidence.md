# Item definition 11: digital-twin-builder

## Source

- [Digital twin builder definition](https://learn.microsoft.com/en-us/rest/api/fabric/articles/item-management/definitions/digital-twin-builder-definition): the parts, their members and the allowed values.
- [Mapping data to entity types](https://learn.microsoft.com/fabric/real-time-intelligence/digital-twin-builder/concept-mapping): the system types with their built-in properties, the entity type name rule, and what the portal lets a user change after mapping.
- [Manage entity types and mappings](https://learn.microsoft.com/fabric/real-time-intelligence/digital-twin-builder/model-manage-mappings): the name rules, the unique type name, the `DateTime` timestamp, the order of the mappings, and what the portal lets a user edit.
- [Tutorial part 2](https://learn.microsoft.com/fabric/real-time-intelligence/digital-twin-builder/tutorial-2-add-entities-map-data): the name `Timestamp`, and that a Generic type has a `DisplayName`.
- [Perform contextualization](https://learn.microsoft.com/fabric/real-time-intelligence/digital-twin-builder/model-perform-contextualization): the two sides of a relationship and its cardinality.
- [Digital twin builder flow](https://learn.microsoft.com/fabric/real-time-intelligence/digital-twin-builder/concept-flows): the on-demand flow made with a builder.

## Service behaviour

Tested on 2026-12-24 and 2026-12-25 (UTC) in a development tenant, with creates, updates and reads of the definition. Four mappings and a contextualization were run once each from the portal, on small tables, and the builder's lakehouse was read with SQL. Results not marked as a run are about what Fabric accepts and stores. A refusal names the kind of part and not the member; each test differed in one thing from a definition that was accepted, except where a row says otherwise.

A builder written from this entry alone, with two entity types, a relationship, three mappings, a nested filter and a contextualization, was accepted and read back whole.

### Where the service differs from Microsoft's pages, or says more

Keep these as they are when the source is read again. Change one only on a new test.

| Entry | Result |
| --- | --- |
| `MappingType` is `NonTimeSeries` or `TimeSeries` | The source lists `non-timeseries` and `timeseries`. Fabric refused both |
| `ProcessingType` is `Iterative` or `Incremental` | The source lists them in lower case. Fabric refused both. Either value was accepted with either `MappingType` |
| `BaseEntityTypeId` values | The source gives no list. 1, 2, 3, 4, 6, 7, 9 and 10 were accepted; 5, 8, 11, 12 and 20 were refused. 0, 13 to 19 and numbers above 20 were not tried |
| `BaseEntityTypeId` meaning | Fabric added these properties itself: 1 `DisplayName`; 2 `DisplayName`, `SerialNumber`, `Manufacturer`; 3, 6 and 10 `DisplayName`, `Type`; 4 `DisplayName`, `Type`, `Frequency`; 7 `DisplayName`, `SKU`; 9 `DisplayName`, `Location`. The names of 3 (Material), 6 (Process) and 10 (System) were read from types made in the portal. The others follow from the built-in properties in the source |
| `BaseEntityTypeId` is optional | Left out, Fabric stored null and added no property. Naming a built-in property among one's own was accepted, and it read back once |
| `Namespace`, `OperationType` are not in the entry | The source marks them as required. Fabric filled them in, and stored `usertypes` when another namespace was sent |
| `Id` of an entity type or relationship is optional | Fabric made one when it was left out. 9999 was accepted for an entity type, though the source says the ID is above 10,000 |
| Property `Id` | On a create, Fabric replaced the ID sent with its own. An update that sent other IDs than the stored ones was refused, and one answer said that a property's ID cannot be updated; each of these updates also made another change. A new property of a stored type was refused without an ID and accepted with an unused number. A new entity type in an update was accepted without property IDs. An existing property sent with no ID was not tried |
| `RelationshipCardinality` is optional | Left out, `OneToMany` was stored |
| `OperationId` of a mapping is required | A mapping without it was accepted and not stored. A contextualization without it got an ID from Fabric |
| `MappingType`, `ProcessingType`, `SourceType` and a filter's `ValueType` | Left out, each was accepted and stored as `0`, which is not one of its values. The first three are marked as required for that reason |
| `Filters`, `SourceSchema`, `TimeseriesEntityLinkProperties` (`NonTimeSeries`) and `EntityInstanceIdSchema` (`TimeSeries`) can be left out | The source marks them as required. A definition without them was stored as one that sends null |
| `Value` with `IsNull` and `IsNotNull` | Accepted without it |
| `type` comes first in a filter | Not in the source. A comparison with `type` as its last member was refused |
| A name in both `Properties` and `TimeseriesProperties` | Refused, with another `ValueType` in each |
| File names are free | The source says the file name is the ID. Mappings sent under other file names were accepted, and the one read back was stored under its `OperationId`, and an entity type without `Id` under the ID Fabric made. Other kinds of part were not tried under another name |
| Names have no rule in the entry | The source gives 1 to 26 characters and a character set, for the portal. Fabric accepted 27 letters and a space in type and property names, and a leading underscore in a type name |
| A create without a definition | Fabric made a lakehouse and an on-demand flow for the builder. A create with a definition made neither. A builder created without one and then updated with a whole definition kept that lakehouse and flow, and read back whole. The source says that the flow comes with every builder |
| `LakehouseId` | An ordinary lakehouse was accepted. Fabric wrote the builder's own tables into it. An update with another lakehouse succeeded and kept the first. A lakehouse of another workspace was accepted and the definition could be read. An ID of no item was refused |
| An update removes only some parts | Mappings and a relationship left out were removed, the relationship even though a contextualization named it. A contextualization left out stayed. Leaving out an entity type was refused |
| An update cannot change a type's name, its `BaseEntityTypeId` or a property's type | Each was refused. A property left out stayed, although the update succeeded. A renamed property was added beside the old one |
| The stored definition can be sent back | Fabric returns the top members of a mapping in camelCase, and entity types with `IsLocked`. Sent back exactly as read, the definition was accepted and unchanged |
| An operation or relationship can be edited under its own ID | A mapping with one more property, once `Iterative` and once `Incremental`, a contextualization with another property and a relationship with another name were stored. The portal does not allow editing an incremental mapping; the one edited here had never run |
| A failed update can be partly applied | Of eight entity types sent, the four before the refused one were stored. A failed set of mappings left none |
| No `definition.format` | `JSON` was refused with `InvalidDefinitionFormat`, on create and on update |

### Confirmed as the source states it

| Entry | Result |
| --- | --- |
| `definition.json` with `LakehouseId` | A create without the part, or without the member, was refused. The other parts can be left out |
| `Name`, `Properties` and `TimeseriesProperties` of an entity type, `Name` and `ValueType` of a property | Each was refused when left out. An empty `Properties` and an empty `TimeseriesProperties` were accepted |
| `ValueType` | The six values were stored. `Integer` was refused |
| `Name`, `FirstEntityTypeId` and `SecondEntityTypeId` of a relationship | Each was refused when left out |
| `RelationshipCardinality` | Both values were stored. `OneToOne` was refused |
| Entity type names are unique | Two types with one name in a definition were refused |
| `EntityTypeId`, `ItemId`, `SourceTableProperties`, `MappingOperationProperties` | A mapping without one of them was refused, and so was an `EntityTypeId` or a property name that does not exist |
| `EntityInstanceIdSchema` (`NonTimeSeries`), `TimeseriesEntityLinkProperties` (`TimeSeries`) | Each was refused when left out |
| `Filters` | All ten comparison operators, the six value types, and a logical filter inside another were accepted. The operators `Like` and `Xor`, and a filter without `type`, were refused. Another `SourceType` was refused too |

### Accepted without a check

- A mapping without `MappedProperties` (stored as an empty list), `WorkspaceId` (stored as null) or `SourceTableName`, or with a table that does not exist.
- A comparison without `SourceColumn`, `ComparisonOperatorKind` or `Value`, and a logical filter without `LogicalOperatorKind` or `FilterOperations`.
- A contextualization without `JoinColumns` or `EntityTypeRelationshipId`, without the entity type or property of a column, with the two columns exchanged, or with a property that does not exist. Without `SecondColumn` it was refused.
- A time series mapping for a type that has no `Timestamp` property.
- `SourceSchema` with a value.

### Confirmed by a run

| Entry | Result |
| --- | --- |
| `EntityInstanceIdSchema` | One entity for each value of the column named: two sites, three pumps |
| `MappedProperties`, `SourceTableProperties` | Text and number columns arrived in their properties, without `SourceSchema`, from a lakehouse without schemas |
| `TimeseriesEntityLinkProperties`, `Timestamp` | An `Incremental` time series mapping, run after the other mapping of its type, put four readings on the right pumps, with time and value |
| `JoinColumns`, `RelationshipCardinality` | `FirstColumn` for the relationship's first type and `OneToMany`: each site was linked as the first side to its pumps |
| `Filters` | `And` of `Gt` with a number as text and `IsNotNull` without `Value` left the one row that meets both |
| Members left out | The mappings had none of the members the entry leaves out or calls optional, and ran |

### Not tested

- Runs with the other filter operators and value types, `ManyToOne`, `SourceSchema`, more than one column in `EntityInstanceIdSchema`, and names outside the portal's rule.
- A time series mapping without `Timestamp`, or one run before the `NonTimeSeries` mapping of its type.
- What `Iterative` and `Incremental` do on a second run. The entry says nothing about it.
- `FirstColumn` left out.
- When Fabric makes the SQL views of an entity type. Two types with a relationship had theirs before any run. A third, without one, ran and had its rows in the tables but no view. In another builder, created with a definition over an ordinary lakehouse, two types had no view about seven minutes after the create, nor about three minutes after a relationship was added.
- What two builders do that share one lakehouse. Both were created, and each kept its own definition. No rule depends on it.

## Decisions

- `.platform` is left out. No create or update needed it.
- Members that Fabric fills in or does not need are cut: `Namespace`, `OperationType`, and `DisplayName` of an operation. A mapping without it stored null; a contextualization without it was accepted and not read back.
- `WorkspaceId`, `SourceTableName` and `MappedProperties` are marked as required, and a contextualization's members are listed, although Fabric accepted definitions without them: a client has no use for an operation without its source or join.
- `definition.json`, relationships and contextualizations are described in one note each, because they are short. The names and allowed values are the tested ones.
- IDs are given as text, as in the source's examples and in what Fabric stores.
- Mappings and contextualizations run through a DigitalTwinBuilderFlow item. That belongs to its own entry.
- What a create with a definition does not make stands under `on_create`.
