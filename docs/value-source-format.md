# Format — operation-contract-value-source.json

Written to `{plane}/{id}/operation-contract/operation-contract-value-source.json` under the corpus root (the repository root), for every live operation. A retired operation (an `index.json` entry carrying `retired`, see [formats/index.md](formats/index.md)) has no such file.

This file gives every request input of the operation exactly one kind and, where the kind needs one, exactly one definitive source. Starting from a goal operation, an agent walks backward from each identity input to the list that supplies it, whose own inputs resolve the same way, until every input is held.

The file is derived, never hand-written: `tools/derive-value-sources.mjs --mode build` writes it from the contracts, the source API specs in `tools/sources/authoring/` and the reviewed rulings table `tools/rulings/value-source-rulings.json`, and `--mode check` refuses a stale file or any rule violation.

The rules a consumer applies when it follows these files (reading a list to its end, scope, matching a person's words to a record, same-record absence) are published once for the corpus in `value-source-rules.json` at the corpus root, which every file names in `rules`. The build writes it and the check refuses it stale.

## The shape

```json
{
  "document": "operation-contract-value-source",
  "plane": "Fabric",
  "spotultra_id": "105",
  "rules": "value-source-rules.json",
  "members": [
    {
      "member": "query_parameters:capacityId",
      "required": false,
      "kind": "identity",
      "source": {
        "operation": "power-bi/9",
        "collection": "/v1.0/myorg/admin/capacities",
        "scope": "tenant",
        "records": "response:value[]",
        "identity": "response:value[].id",
        "name": "response:value[].displayName",
        "match_on": ["response:value[].displayName", "response:value[].sku", "response:value[].region"],
        "paging": { "by": "none" }
      },
      "basis": "ruling:R-CAPACITY-ADMIN",
      "reason": "…"
    },
    {
      "member": "query_parameters:type",
      "required": false,
      "kind": "fixed_values",
      "source": { "enum_ref": 15 },
      "basis": "rule:list-filter-enum(response:workspaces[].type)"
    }
  ]
}
```

## A record

| key | holds |
| --- | --- |
| `member` | the input's field identity. Every leaf request member of the shape file has one record, in shape-file order. Members of array items are named with `[]` (`body:items[].id`); a non-object body root is `body:$root`. |
| `required` | true when the body (for a body member), the member and every enclosing member are required |
| `kind` | one of the seven kinds below |
| `source` | present for `identity`, `fixed_values`, `same_record` and `runtime` |
| `accepts` | for kind `person` only: the forms the input takes, each `{form, when?, from}` with `from` `person` or `gap` (with its `gap`); at least one form is the person's |
| `existing` | for kind `person` only: the input names a thing that already exists and that no corpus list can confirm (for example `onelake-path`, `external-storage-location`); the person states it exactly |
| `form` | for kind `person` only: `{evidence, named?}`, the source's own statement of the value's form, with a named form (`time-of-day-hh:mm`, `windows-time-zone-id`, `onelake-item-path`, `file-bytes`) where one fits |
| `qualifies` | inputs whose meaning this optional input changes (a schedule's time zone qualifies its times and days); a consumer asks for it whenever one of them is supplied |
| `encoded` | On a `person` record: `{as, when: {member, values}}`. The text of the value is written in the encoding `as` (`base64`) when the sibling input `when.member`, in the same object, holds one of `when.values` (`payload` is base64 when `payloadType` is `InlineBase64`). Derived for a text input whose sibling is named like it with `Type` appended and has an allowed value that names the encoding (the generator's `encoded` setting); 99 inputs, one in each of 99 operations. A consumer that fills the value from a file's bytes writes them in that encoding when the sibling holds such a value |
| `meanings` | value → list of names; a value may have several. For a `fixed_values` or `identity` record whose source names its integer values one by one (stage order 0 Development, 1 Test, 2 Production). For a `fixed_values` record or condition that takes an enum: the description the source specification gives the value in its own value list (`x-ms-enum.values[].description`), where every specification that states exactly the enum's values describes the value in the same words, and the description without a leading article and closing period is at most four words and does not hold the value itself (`MLModel` → machine learning model, `PPTX` → Microsoft PowerPoint; "East US region" for `East US` and "PowerBI report" for `Report` only repeat the value with more words and are not written); then the names of a `value_names` ruling, for a name in common use that the specifications do not state (`SemanticModel` → dataset, `SQLEndpoint` → SQL analytics endpoint). Names are compared whole with a person's word, so a description that is a short phrase and not a name does no harm; the limits are the generator's `value_names` setting |
| `many` | for an identity input that is a list of identities (an array of ids, or an id inside each element of an array): `element`, `fill` (`either`: by a set selection or by naming elements; `named`: only by naming), and where stated `max_items` (per request) with its basis (`contract`, `evidence` or a ruling), `max_items_evidence` and `max_items_shared_with`. An input without `many` takes exactly one identity per request |
| `records` | for an identity input, the records of its source list this operation takes: `requires` (conditions a record must satisfy) and `excludes` (conditions a record must not satisfy), each `[{member, values}]`, with `basis` (the ruling) and `reason`. The list still returns such records; a consumer leaves them out of a set, says so, and refuses one the person names |
| `gap` | the gap's name, for kind `gap` |
| `sign_in_name` | on a `gap` record that carries `lookup`: `{for, operations, basis}`. `operations` make the same change and take a user's sign-in name instead of an object ID; `for` is the value of `lookup.by` they apply to (`User`) |
| `basis` | how the record was decided: `rule:<name>` or `ruling:<id>` of the rulings table |
| `reason` | for a ruling, its reviewed reason, copied so the file explains itself |

An operation that supplies a list carries `lists`, one entry per record array used as a source, as a condition's resource or as a child list of another list's records: `{records, scope, paging, show, conditions, reach?}`. `show` names the members to show a record by. It is the record's name member where it has one; otherwise its `id`, its members with allowed values and every text member offered as a condition, none of them inside an array. Each condition is `{member, compare, enum_ref | values | resource, filter?, applied, basis?, reason?}`: `compare` is `identity` (with `resource`, an identity source or `{gap}`), `fixed_values`, `value`, `date` or `number`; `applied` is `filter` (with the list's own request input in `filter.input`, plus any `filter.with` settings) or `after-reading`. Conditions are the record's own members at any depth, inside objects and inside arrays (`connectionDetails.type`, `principal.userDetails.userPrincipalName`, `properties.publishDetails.componentPublishInfo.sparkLibraries.state`, `tags[].displayName`, `creationMethods[].parameters[].name`), and the elements of arrays of single values (`admins[]`): identities other than the record's own, members with allowed values, booleans, text a person can state, dates and numbers. Text a person can state is a string member with no declared format, no allowed values, no identity-shaped name, no `sensitivity` and no literal name semantics, whose leaf name matches no `stated_text` ruling and which no `condition_resources` ruling excludes; it is compared as a whole value after reading. A path, location or link (`connectionDetails.path`, `properties.oneLakeTablesPath`, `storage_location`, `webUrl`) is admitted, even when its value is written as a URL. A member the list returns only when a request setting asks for it is not a condition, of any kind, because a list is read to its end with its optional inputs unset: a top-level member is returned only on request when an optional query input of the list names it, among the input's allowed values or in the sentence of its source description that begins "Supports" (`include` `DefaultIdentity` on `fabric/343`, `$expand` "Supports `capacity` and `group`" on `power-bi/14`, "Supports `tiles`" on `power-bi/17`). An array whose own source description begins "(Empty value)" (`users` on `power-bi/160`) or says it is "only returned when `$expand`" asks for it (`stages` on `power-bi/45`) is not read either, at any depth, and its members are not conditions: a condition on it could never match. What stays out, and why: a member with a declared format is not plain text (a `date-time` is a date condition, below, and a `uri` is a locator whose exact text a person does not state); a credential is never offered as a condition; a literal name is not a path; each `stated_text` row names a kind of text that whole-value equality cannot serve, with its reason (descriptions and messages are prose, key identifiers are locators, JSON text and connection strings are composite values, format and display strings are presentation); and each text exclusion in `condition_resources` names one member with its reason (free text, serialized documents, key material, durations, runtime tags). A string member whose declared format is `date-time` or `date` is a `date` condition, and so is a timestamp declared as plain text that a `stated_text` row carrying `compare: "date"` names by its leaf (`lastSyncDateTime`, `startTimeUtc`), with that ruling as its `basis`. An `integer` or `number` member that is not an identity and has no allowed values is a `number` condition, unless a `condition_resources` ruling decides otherwise with its reason: a code is offered for equality (a goal's `status` as `fixed_values` with its names, a stage's `order` as `value`), and a duration whose unit is in a sibling member (`queuedDuration.value`) or a time held as an integer with no stated unit (`created_at`) is excluded. A date or number condition carries no value of its own in the file: a person states it with a bound (before or after a date, below or above a number, or both bounds for a range), as absent, or as a bound that absent values also meet; the bounds are exclusive, a date without a time stands for its whole day in UTC, and a record whose member is absent, null or unreadable as a date or number meets no bound (`value-source-rules.json`, `sets`). It is always applied after reading and never carries `filter`, even where the list takes an input of the same name or a `list_conditions` ruling names the member. A condition inside an array is met when an element of the array meets it, and conditions on the same array must all be met by one element of it, level by level (`value-source-rules.json`, `sets`); an empty or absent array meets none. Such a condition is applied after reading, never sent as a filter, and never in `show`. An identity inside an array that no rule resolves carries a `condition_resources` ruling naming its owning list, or excluding it with the reason it names nothing a list returns. There is no depth limit: a member three or more objects deep is a condition under the same type rules as any other, always named by its full path from the record, and a record in which an object on that path is absent or null does not hold the member and meets no value or bound stated for it (`value-source-rules.json`, `sets`). An identity at any depth that no rule resolves carries a `condition_resources` ruling, like one inside an array: its owning list, an external gap, or the reason it is left out (a failure's `relatedResource.resourceId` is a diagnostic, an environment publish's `targetVersion` names nothing a list returns). A condition's resource is resolved by the same identity rules and rulings as an input, treated as an input of the list operation itself. A condition is sent as a filter only when the same operation takes an input of that member's name (or its dotted path joined in camel case), or by ruling, and only for exact values: a date or number bound is never sent as a filter, and text is never sent as a filter, because a service's own text filter may compare case or parts differently from the matching rule and shrink the set. `reach` names inputs whose default decides how far the list reaches, with `default_basis` (`prose`: stated only in the list's own source description, quoted in `evidence`). A condition's resource binds every path input of its supplier: `{input, from}` (the list's own input), `{input, from_member}` (a member of the same record) or `{input, when_absent}` (unbound, and why). A nested identity outside arrays whose enclosing object also holds a member named like one of its resource's path inputs is resolved in that member's scope, not the list's: `target.oneLake.itemId` on a shortcut list (`fabric/377`) binds the items list's `workspaceId` with `from_member` `target.oneLake.workspaceId`, because the record itself says which workspace the item is in, and a shortcut whose target sits in another workspace would otherwise never match. The rule is derived, never ruled, and a top-level identity is not affected: its record's `workspaceId` is the list's own.

A condition says which member may be stated and how one value is resolved and compared; how many values a person states is not in the file. The rules file (`sets`) says a condition whose `compare` is `identity`, `fixed_values` or `value` may be stated with several values, as included (the member equals one of them) or as excluded (it equals none of them, which a record without the member also meets). Each value is resolved as a single value is. Only a condition stated as one value is sent as a filter. The same rules say what an excluded condition means inside an array (no element has the value), that an excluded value no record carries stops the chain, and where several values or an exclusion are not stated: a condition resolved once per record, an exclusion inside a child list, and an exclusion beside another condition on the same array. No key or vocabulary value carries any of this.

A `value` condition is compared as a whole value, or, where the person states a fragment and how it is compared, by that fragment: the record's text starts with it, ends with it or contains it, after the same normalization (outer white space trimmed, Unicode NFC, case ignored). There are no wildcards or patterns. The rules file (`sets`) says so, and says where a fragment is not taken: a `value` condition that carries a `basis` was decided by a ruling as an exact value (a time zone ID, an experiment ID) and is always compared as a whole, and naming one record through `match_on` stays whole-value. A `value` condition never carries a `filter`: the generator attaches a `list_conditions` ruling only to a condition that is not text, so a ruling that names a text member is unused and fails the check. No key or vocabulary value carries the fragment form.

A list whose records each have a list read under them carries one more condition for each such child list: `{member, compare: "child_list", child: {operation, records, context}, applied: "after-reading", basis: "rule:child-list"}`. `member` is the record's identity, by which the child list is read; `child.operation` and `child.records` name the child list, whose own `lists` entry holds its paging, reach and conditions, so nothing of it is copied; `child.context` binds every required input of the child list, `{input, from}` from the parent list's own input and `{input, from_member}` from the record's identity. A record meets it when at least one record of its child list meets the conditions stated for that list; an empty child list meets none, and it never means the latest child record (`value-source-rules.json`, `sets`). It is derived, never ruled, by reversing the identity edges: a child list is a live GET operation whose path ends in a fixed segment, whose records are its declared collection or `value[]`, and whose last path parameter is an identity supplied by the parent list (`power-bi/183`, a dataset's refresh history, under `power-bi/160`). Left out, each by a rule: a preview operation that has a released twin on the same path; a read of one record, whose path ends in a parameter; a child list whose identity source carries a binding other than `{input, from}`; and a child list with a required input that neither the reversed bindings nor a fixed value fill (a connection id, a required `$top`, a `beta` flag with two values), because it could not be read for each record without asking the person. A child list is described in its own file even when nothing else uses it as a source. `list_reach` rulings are matched by query input name, so a child list whose default reach is stated only in its own description (a refresh history returns "the last available 60 entries" unless `$top` asks for more) carries no `reach` yet; the condition holds over the records the list returns. A list whose records are of the same kind as a general list's also carries the general list's child lists, with the basis `rule:child-list-of-kind` and its own record's `id` bound to the child list's input: the general list is the one in the same parent path that takes `type` as a filter, and a list is of its kind when its records carry `type` with the same value list (58 typed item lists carry the five child lists of `fabric/343`).

A document may also carry `choices`: each `{at, choose, applies, scope?, selected_by, branches[{name or value, members, required}], basis}`, where `applies` is `always` or `when-present` (only when the optional container is supplied); a discriminator value the contract lists no branch for is a branch with no members. Each choice says that the body offers alternative branches at `at`, whether `exactly_one`, `at_least_one` or `at_most_one` is chosen, what selects a branch (`presence`, or a discriminator `{member, ownership}`), and which members become required once a branch is chosen. Contract discriminators are carried as they are (`contract:discriminators`); others come from reviewed rulings citing the source schema.

A choice whose contract discriminator sits inside a branch of an earlier one (the contract's `scope: {path, values}`) carries `scope`: `{member, values}`. `member` is the selector of that enclosing choice, in the address form of `selected_by.member` (`body:connectivityType`, `body:configuration.type`, `body:conditions[].type`), and `values` are the contract's scope values in the contract's order. The choice applies only where that member has one of `values`, inside an array the member of the same element; outside it the choice is not offered and the members of its branches are not sent (`value-source-rules.json`, `choices`). The credential choice of `fabric/16` at `body:credentialDetails.credentials` carries `{"member": "body:connectivityType", "values": ["ShareableCloud", "StreamingVirtualNetworkGateway", "VirtualNetworkGateway"]}`: its `OnPremisesGateway` branch also sends `credentialType`, with `credentials.values`, but no credential branch applies there. The occurrence choice of a schedule (`fabric/212`, `body:configuration.occurrence`) carries `{"member": "body:configuration.type", "values": ["Monthly"]}`. `scope` is derived, never ruled, and present exactly when the contract discriminator has a scope: 20 choices on 19 operations, 3 of them inside array elements (`fabric/805`, `fabric/840`, `fabric/841`). It leaves `applies` as it is, which still says whether the selector member itself is required. A response's discriminators (39 of the 59 scoped ones in the contracts) are not carried: a value-source file has no response choices.

## The kinds

| kind | the value comes from | `source` |
| --- | --- | --- |
| `identity` | the list operation of the collection that owns the resource | `operation` (`<plane-directory>/<id>`), `collection` (its path), `scope` (`tenant` or `caller`), `records` (the record array), `identity` (the member holding the identity), `name` (the member holding the human-readable name, or null), `match_on` (the members one record can be named by: its name, then every other member a person can state, each compared as a whole value), `paging` (how the list is read to its end), optional `select_by` (fixed-value members that narrow the list, only where the list accepts the same filter), optional `handed_over_by` (earlier operations that return this identity), optional `context`, optional `match`, optional `scope_limitation` |
| `fixed_values` | the contract's own allowed values | exactly one of `enum_ref`, `values` (a boolean's `[false, true]`) or `fixed_value` |
| `person` | the person: a name, description, date, content they write, or a value only they hold | none |
| `same_record` | the record already selected for another identity input of the same operation | `input` (that identity input), `record_member` (the member of that record to copy), `when_anchor_absent` when the anchor is optional (`omit`, or `{value}`), optional `allowed` (the consumer's own `enum_ref` where the record member's value list differs) |
| `option` | a request-shaping choice of the caller (expand, filter, select, top, format, include, byte range ...) | none |
| `runtime` | a mechanical value the runtime owns (paging, leases, preconditions, checksums, operation handles ...) | `handled_by`; for a handle, `produced_by`, `returns` (`response:<member>` or `header:<name>`) and, where the producer shares path parameters with this operation, `context` (the producer's inputs bound from this operation's, see below). How the producer's accepted call is followed is its contract's lifecycle, never the value source |
| `gap` | nothing the corpus can supply; the gap is named. An `external:<system>` gap (`external:microsoft-entra`, `external:microsoft-purview-labels`, `external:azure-resource-manager`) is a value owned by a system outside the corpus that no Fabric, Power BI or OneLake operation supplies: it is never composed or inferred and is satisfied by the exact value as the person states it. Where it carries `lookup`, the value may instead be looked up in a directory list when the consumer has that lookup enabled ([below](#a-directory-lookup)). Every other gap stops a chain that needs it | none; `gap` names it, and `lookup` where a directory list can supply the value |

`paging.by` is `continuation` (the contract's pagination block: `uri`, `token`, `token_query_parameter` or `token_body_member`), `offset` (a Power BI list taking both `$top` and `$skip`, with `page_size` where the contract states a maximum), `none` (one response holds the list), or `first-page-only` (the response returns a next-page token, `next`, that no request input can send back). `scope` is `tenant` for an admin list or a directory list (a host in the generator's `tenant_scope_hosts`) and `caller` for a list of what the caller can access. `match_on` is the name member, then every other member of the record, at any depth inside objects, that is text a person can state: the same test that makes a member a `value` condition of a list ([above](#a-record)), so a `condition_resources` ruling that excludes a member or admits it as a `value`, and a `stated_text` ruling, decide both. `fabric/15` gives `displayName`, `connectionDetails.path` and `connectionDetails.type`, so "the MySql connection" names one record. Left out, each by a rule: a member with allowed values or a boolean (a person's word for one is mapped to its value, which `select_by` and a set condition do; a whole-value comparison would bypass that); a member with a declared format, an identity, a credential and a literal name; text a `stated_text` ruling compares as a date; a number, except a stage's integer `order` (the generator's `match_on.members` setting), whose values a record's `meanings` name; a member inside an array, because a value taken from the record being processed must be one value; a member the list returns only on request; and, on a record that has a name of its own, the members of a nested object that has an identity and a name (an owner, a principal, a capacity, a tenant key), because they name that related object and not the record. A record with no name (a role assignment) is named by them (`principal.displayName`, `principal.userDetails.userPrincipalName`). A broad member such as a type often matches several records; the rules file (`matching`) says the consumer then stops and asks, and never picks.

A context binding whose `from` is optional states `when_absent`: `fallback`, `branch-required`, `my-workspace` or `resolve-independently`. An array input whose elements carry the enum has `source.applies_to: "items"`.

`context` binds a supplier's own path parameters for this use: `{input, from}` takes the consumer's input `from`; `{input, from, fallback}` takes `fallback` when `from` is empty; `{input, value}` is a literal. A supplier parameter without a binding resolves through the supplier's own value source. `match` lists record members that must equal consumer inputs when the list itself cannot filter.

A handle's `source.context` binds its producer's inputs in the same `{input, from}` form (`from` is this operation's input), so the producer is called on the resources this operation names: rule `shared-path` pairs the path parameters at the same positions under the same leading URL segments on the same host (power-bi/213 `exportId`: power-bi/207 `groupId` and `reportId` from 213's own). A producer input without a binding resolves through its own value source.

A `handed_over_by` entry may carry `context`, `unbound`, `basis` and `reason`, about this operation's other inputs when the handed-over value is used. `context` is `[{input, from_producer}]`: `input` takes the value the producer was sent in `from_producer`. A path identity's parents (the path parameters before it) are bound by rule `shared-path` where the producer's path names them at the same place, or by rule `contract-read`, through the reconciliation read that the producer's contract declares for a `header:Location` hand-over (fabric/369 `itemId` from fabric/206 `dataPipelineId`). A body or query identity, or a path on another host, is bound only by a `handover_contexts` ruling with evidence, named in `basis` with its `reason` (never by shared path: a body identity can name something in another workspace). `unbound` is `[{input, why}]`, every remaining candidate: `producer-path-differs` (a parent of a path identity that nothing binds) or `not-in-path` (a path parameter the producer's path shares with this operation's, while the identity is a body or query member). An entry with `unbound` is not used; the identity is resolved through its source list. Rule `other-item-type` offers no hand-over from a producer that works on another kind of record than the one a path identity is nested under: where the paths first differ, each names a different collection before a parent of the identity, and neither is the other's second name for that record (the collection the identity's source reads it through, or the one the producer's contract binds its record into). A data pipeline's run never hands over a notebook's job instance (fabric/514); a generic item run (fabric/370) and the generic job-instance read (fabric/368) still take them.

## A directory lookup

A principal's object ID (`principal.id` and the like) is an `external:microsoft-entra` gap: no Fabric, Power BI or OneLake operation lists directory objects. Where the same object has a sibling `type` member, the gap also carries `lookup`:

```json
{
  "member": "body:principal.id",
  "required": true,
  "kind": "gap",
  "gap": "external:microsoft-entra",
  "lookup": {
    "by": "body:principal.type",
    "sources": {
      "User": { "operation": "microsoft-graph/1", "…": "…" },
      "Group": { "operation": "microsoft-graph/2", "…": "…" },
      "ServicePrincipal": { "operation": "microsoft-graph/3", "…": "…" }
    }
  },
  "basis": "ruling:R-PRINCIPAL"
}
```

`by` is the sibling member that says which kind of thing the value identifies; `sources` gives an identity source, in the usual shape, for each of that member's values that a list can supply. A value with no entry (`EntireTenant`, `ServicePrincipalProfile`) has no list. A condition's resource that is such a gap carries the same key, with `by` naming the record's own type member (`response:value[].principal.type`). The record stays a gap, with its kind unchanged, because the lookup is optional: a consumer that has not enabled it, or a person who states the exact ID, uses the gap as before. The rule is in `matching` of `value-source-rules.json`: `by` is read first; the person's words are resolved through the source of its value only where the consumer has that lookup enabled; a stated ID is never looked up; for a condition, the type condition must be stated in the same set. Today the `resources` ruling `R-PRINCIPAL` gives it to 10 inputs on 10 operations and 9 conditions on 9 lists; an Entra identity with no type sibling (`microsoftEntraMembers[].objectId`, ruling `R-ENTRA-MEMBER`), a tenant ID and an application ID stay plain gaps.

An identity source may carry `match_filter`, given only by a `match_filters` ruling for a list that is a directory, too large to read to its end for one match:

```json
"match_filter": {
  "input": "query_parameters:$filter",
  "between": " eq '",
  "after": "'",
  "escape": [{ "text": "'", "as": "''" }],
  "join": " and ",
  "basis": "ruling:MF-GRAPH-DIRECTORY"
}
```

A match on such a source is sent as the list's own request filter in `input`: for each name pair, the member's name inside the record, `between`, the value with each `escape` text replaced, then `after`; pairs are joined by `join` (`userPrincipalName eq 'kelly@example.com'`). Every record the read returns is still compared by the matching rules, so the filter narrows and never selects, and several matches stop with the candidates as always. This is the one case in which a name is sent as a filter; a set's text conditions are still never sent. Every member of such a source's `match_on` is a top-level member of the record, so that its name is also its name in the filter.

## Content an earlier read returns

An operation whose body takes a whole object or list that a read returns carries `content`, one entry per such input:

```json
"content": [
  {
    "input": "body:definition",
    "handed_over_by": [
      { "operation": "fabric/365", "returns": "response:definition" }
    ]
  }
]
```

`input` is a top-level body member (`body:<name>`) that is an object or a list of objects. Each `handed_over_by` entry names a read and the top-level member of its success response that holds the value. The member records under the input are unchanged: they still say what the person supplies when no such read ran. The meaning is in the `content` rules of `value-source-rules.json`: when the same chain ran the read before this operation, the input is filled from the read's response, unchanged, and the person is not asked for it. An entry carries no `context`: this operation's other inputs are chosen independently of the read's.

A `handed_over_by` entry may carry `carries`, a list of `{input, from_producer}`: `{"input": "body:definition.format", "from_producer": "query_parameters:format"}`. The read does not always return that member, and the option of its own request decided it. When the copied value has no value for the member and the read was called with the option, the option's value fills it; a returned value is never replaced. It is derived where the read takes an optional query input and the content input declares a member of the same name directly under it, for the names in the generator's `content.carried_options` setting (`format`).

An entry is derived, with no ruling, only when all of these hold:

1. At least one input under the member is of kind `person`, so nothing else supplies it.
2. The producer is another live operation that reads: a `GET`, or a contract with `effect: read`.
3. The producer's success response has the same member at its top level, and every member the input declares exists under it with the same relative name and the same type. The producer may return more. Formats and allowed values are not compared, because the same Microsoft schema states them differently in a request and in a response.
4. Producer and consumer work on the same record collection, on the same host with parameter names ignored. An operation's collection is its own path when a live `GET` exists at that path (a create and its list); otherwise it is the path before the last parameter that follows a literal segment (`/v1/workspaces/{workspaceId}/reports/{reportId}/getDefinition` belongs to `/v1/workspaces/{}/reports`).

Member names and types alone are never enough: without rule 4 the same shapes would pair a notebook's definition with a report, and a principal with a role assignment. The collection rule is what keeps a pairing inside one kind of record.


## Values the service refuses

An operation carries `service_refusals` when the service has been seen to reject a value that the published schema allows on one of its inputs:

```json
"service_refusals": [
  {
    "member": "body:definition.format",
    "values": ["PaginatedReportDefinition"],
    "http_status": 400,
    "error_code": "InvalidDefinitionFormat",
    "correction": "Send definition.parts and leave definition.format out.",
    "evidence": "…"
  }
]
```

`member` is an input of this operation, `values` the values refused there, `http_status` and `error_code` what the service answered, `correction` what to send instead, and `evidence` where and when the refusal was seen. An entry comes only from a `service_refusals` ruling and changes nothing else: the member's record, the contract and the enum keep the value as published, and an entry binds only the operation it is recorded on. A consumer refuses to compose a request that gives a listed value at that member, and says why with the entry's own fields. `tools/check-corpus` (check `service-refusals`) also checks each published entry against the shape the MCP reads.

## The rules

Only live operations are derived, and only live operations take part in a derivation: a retired operation is never a list, the owner of a path parameter, a hand-over producer or one of a released/(beta|preview) pair, and no rule or ruling may name it in another operation's file.

Applied in this order; the first that settles an input decides it.

1. A reviewed member ruling for this operation and member.
2. A member carrying `fixed_value` is `fixed_values`.
3. A path parameter with `enum_ref` is `fixed_values`. A `preview` or `beta` query flag of one of a released/(beta|preview) pair on the same method and path is `fixed_values` with exactly the value that selects it (`false` released, `true` marked). Any other path parameter is the identity of a resource in the collection its URL names: the supplier of `{itemId}` in `/v1/workspaces/{workspaceId}/items/{itemId}` is the GET list on `/v1/workspaces/{workspaceId}/items`, bound to the same `workspaceId`. OData keys (`scorecards({scorecardId})`) read as `scorecards/{scorecardId}`. A collection ruling replaces this where the collection has no list or the identity member is not `id` (or `name` for a `…Name` parameter).
4. A query `$top` or `$skip` on an operation that takes both is `runtime` (`offset-paging`). Then the contract's own value list (`enum_ref`, item `enum_ref`, boolean), which wins over every name ruling; then a reviewed name ruling (by section and input name or pattern).
5. `enum_ref` (or an array's item `enum_ref`) is `fixed_values`; a boolean is `fixed_values` with `[false, true]`.
6. Any header left over fails the check.
7. A query filter of a GET list whose name equals a member of the operation's own listed records carrying an enum takes that enum (`encryptionStatus` matches `encryption.status`).
8. A reviewed resource ruling (by input name, name list or full-name pattern, optionally host and scope).
9. An identity-shaped input (uuid format, or a name that is `id` or ends in `Id`, `ID`, `Ids`, `IDs`, `Guid` or `GUID`) is supplied by the list of the collection that owns that name as a path parameter, on the consumer's host. Where admin and non-admin collections both own it, the consumer's own scope decides; then the collection whose parent identities the consumer already holds, using as many of them as possible; with none held, the least nested. An unresolved choice fails the check.
10. Anything else is `person`.

After the rules, an input whose contract carries a value list but that came out as `person` or `option` (from a member ruling) becomes `fixed_values` (`rule:contract-values(...)`); an integer `person` or `identity` input whose source names its values one by one gains `meanings` (and a `person` one becomes `fixed_values`, `rule:described-values`); and a required input that came out as `option` becomes `person` (`rule:required-option(...)`): it cannot be left out and its contract states no default.

A list is a GET returning a declared collection, a root array, or exactly one top-level array of records. Where a beta or preview twin lists the same collection, the released operation is the list. A get-by-id read confirms an identity already held and is never a source, unless a ruling marks the records as existing only inside that enclosing record. No supplier is ever inferred from a response field that merely carries a matching name.

## What is a failure

`--mode check` fails, and `--mode build` writes nothing, when:

- a retired operation has a value-source file (`retired_value_source_present`)
- a live operation's file names a retired operation in `source.operation`, `produced_by`, `handed_over_by[].operation`, `content[].handed_over_by[].operation` or a condition's `resource.operation` or `child.operation` (`retired_operation_named`)
- an input has no record, two records, or a record out of order
- a required input is a gap that no ruling names (every gap must be a reviewed, named gap)
- an identity's supplier is missing, not a GET, not a list, a get-by-id read without an enclosing-record ruling, or lacks the identity or name member
- a URL-derived identity's supplier is not the list of the collection the URL names
- a context binding names an input the supplier or the consumer does not have
- a same-record value's anchor is not an identity input, or its record lacks the member
- a fixed-value source has no single form, or names an enum the store does not hold
- a runtime value does not say what handles it, or names a producer that does not exist
- a body input is required under an optional body, or an `option` is required
- `accepts` is malformed or appears outside kind `person`
- an identity's `scope`, `paging` or `match_on` disagrees with the supplier's contract, a `continuation` list cannot be continued, or a tenant-scope (admin) consumer has a caller-scope supplier without a ruling's `scope_limitation`
- a required same-record value hangs off an optional anchor without a `{value}` for the anchor's absence, or an optional anchor's absence is unstated
- a choice names a member the operation does not have, or a branch requires a member outside it
- a choice's `scope` is not its contract discriminator's (present without one, missing where the contract has one, or another member, values or order: `choice_scope_mismatch`), names a member that is not the selector of a choice listed before it (`choice_scope_enclosing_missing`), or a value that choice has no branch for (`choice_scope_value_unknown`)
- `existing` or `form` appears outside kind `person`, or `qualifies` names a missing member
- an identity has nothing in `match_on` and no `handed_over_by` (it must be a gap instead), a hand-over names a missing operation, or `select_by` names a missing member or filter
- a context binding with an optional `from` does not state `when_absent`
- a handle's or a hand-over entry's `returns` is not in its producer's response (a member of a success response, a header a success response declares, or the header its reconciliation read takes)
- a handle's `context` names an input the producer or this operation does not have, has a binding of another form, or leaves a shared path parameter of the producer unbound
- a hand-over entry comes from a producer that works on another kind of record (rule `other-item-type`), or leaves a candidate input neither bound nor in `unbound`, or lists one in both; binds a body or query identity without a ruling; has an unknown key, an empty `context` or `unbound`, a `why` outside the vocabulary or not fitting the identity, a binding naming an input this operation or a request input the producer does not have, a repeated binding, or a `basis` that is not a `handover_contexts` ruling (with its reason)
- a condition's resource leaves a supplier path input unbound, or a binding names a missing input or record member
- a child-list condition names an operation that is not live (`child_operation_missing`) or a list its file does not describe (`child_list_entry_missing`), leaves a required input of the child list neither bound nor fixed (`child_input_unbound`), binds an input the child list does not have (`child_binding_input_missing`), takes `from` from an input the parent list does not have (`child_binding_from_missing`) or `from_member` from a member its records do not have (`child_binding_member_missing`), binds nothing from the record (`child_not_bound_to_record`), or repeats a child list on one parent list (`child_duplicate`)
- a `content` entry's `input` is not a top-level body member that is an object or a list of objects with a `person` input under it (`content_input_invalid`); its producer is not another live read (`content_producer_invalid`); `returns` is not the same top-level member of the producer's success response, or a member the input declares is missing there or has another type (`content_not_returned`); or producer and consumer work on different record collections (`content_collection_differs`)
- `records.requires` or `records.excludes` names a member the source's records do not have (`record_rule_member_missing`), or `records` holds neither (`record_rule_empty`)
- `meanings` names a value the enum does not hold (`meaning_value_unknown`)
- a `condition_resources` ruling whose `values` are not scalars, whose `names` name a value it does not list, or that also carries `exclude` or `compare` is refused when the rulings are read (`condition_values_ruling_invalid`)
- `encoded.when` names a sibling that is not a `fixed_values` record of the document holding every one of its values (`encoded_sibling_invalid`)
- `sign_in_name.for` is not a value the gap's `lookup` has a list for (`sign_in_name_kind_unknown`), or `sign_in_name.operations` names an operation that is not live or is the operation itself (`sign_in_name_operation_missing`)
- a content hand-over's `carries` is not what the rule derives for that read (`content_carries_invalid`)
- a `service_refusals` entry names a member that is not an input of the operation (`service_refusal_member_missing`); a `service_refusals` ruling without `operation`, `member`, `error_code`, `correction` or `evidence` as text, an integer `http_status`, or `values` that are a non-empty list of distinct single values is refused when the rulings are read (`service_refusal_ruling_invalid`)
- an identity input that is a list of identities lacks `many`, or an identity source's list has no `lists` entry in its operation's file
- a condition names a member the records do not have, an identity condition has no resource (or gap), a condition's filter names an input the list's contract does not have, or a `reach` names a missing input
- a list has nothing to show its records by
- a ruling is unused
- a contract has a top-level key, request block key or member key the derivation does not read, or a member shape whose inputs it cannot enumerate (members outside an object, items outside an array, members under nested items)
- a value-source file or `value-source-rules.json` has a key the shape manifest does not allow, lacks a key it requires, or has a vocabulary value, address form or value type it does not record (see Shape)
- the text of `value-source-rules.json` differs from the text whose digest the manifest records
- a `lookup` names a `by` member the operation or record does not have (`lookup_by_missing`) or one without allowed values (`lookup_by_without_values`), has no sources, names a value its `by` member does not allow (`lookup_value_unknown`), or a source that is not a live list, names a member the list does not return, cannot be matched, differs from the list's own scope or paging, has a required input nothing fixes, or has no `lists` entry (`lookup_source_not_list`, `lookup_source_member_missing`, `lookup_source_unselectable`, `lookup_source_mismatch`, `lookup_source_input_unbound`, `list_entry_missing`)
- a `match_filter` names an input the list does not take, a required one or one that is not text (`match_filter_input_invalid`), has no ruling behind its `basis` (`match_filter_not_ruled`), or stands on a source whose `match_on` holds a member inside an object or an array (`match_filter_member_nested`)
- a published file differs from the derivation

Every mode stops before deriving, and build writes nothing, when an index plane key is not a known plane folder or an id is not numeric, or an entry's `retired` is not an object; when an indexed operation's source spec is missing at its index path or does not annotate that operation; when the rulings file lacks one of its groups, or has any other top-level key; when a `stated_text` row has no `pattern`; or when a ruling's regular expression flags go beyond `i`, `m`, `s` and `u`. A build that fails while writing leaves every file as it was.

## The rulings table

`value-source-rulings.json` holds only what the rules cannot settle, in groups, among them `handover_contexts` (bindings of a hand-over's other inputs that the path rules cannot make, by producer, sections and member names, with `evidence`), `choices` (branch choices stated by the source schema), `handovers` (hand-overs the contracts do not declare), `list_conditions` (condition filters whose input has a different name), `list_reach` (prose-stated reach defaults), `match_filters` (the directory lists whose identity sources send a match as the list's own request filter, with the filter's input and the text it is built from), `condition_resources` (resources of record members the rules cannot resolve; exclusions, such as a number whose unit a sibling states; value comparisons, which a number that is an open code takes (`compare: "value"`, a stage's order); and `values` with optional `names`, for a number that is one of a closed list of codes its source states, which becomes a `fixed_values` condition with those values and `meanings` (a goal status 0 to 5 with its six names). A number that is a code is never removed: it is offered for equality), `stated_text` (kinds of text a person does not state, each a `pattern` tested against a string member's leaf name, with optional `flags`; a match keeps the member out of text conditions, and a row carrying `compare: "date"` makes the member a date condition instead), `element_limits` (element limits stated only in an operation's limitations), `names` (input names with a corpus-wide kind, such as protocol headers and query options), `resources` (identity names mapped to their owning collection, or to a gap), `collections` (path collections with no list of their own, or whose identity member is not `id`), `members` (single members of single operations), `record_rules` (record `requires`/`excludes` on an identity input), `sign_in_names` (a looked-up gap's `sign_in_name`) and `value_names` (names in common use for enum values, copied into `meanings`). A further group, `service_refusals`, holds the values a service was seen to refuse although the published schema allows them: each row names the `operation`, the `member`, the `values`, the `http_status` and `error_code` answered, the `correction` and the `evidence`, and is copied into that operation's `service_refusals`. Every row carries an `id` and a `reason`. Changing a row and rebuilding is the only way a record changes.

## Shape

The shape is recorded in `tools/derive-value-sources.manifest.json`: the keys every object may and must carry, the values of every behaviour-driving vocabulary (`kind`, `paging.by`, `compare`, `applied`, `when_absent`, `choose`, `applies`, `selected_by`, `ownership`, `many.fill`, `accepts[].from`, `scope`, `form.named`, `encoded.as`, a hand-over's `unbound[].why`, `source.applies_to`, `source.when_anchor_absent` and `reach[].default_basis`), the address forms, and the sha256 of the rules text. Check and build validate every derived document and the rules file against it and fail on anything it does not record, and fail when the rules text no longer matches the recorded digest. So a change of shape, vocabulary or rule text updates the manifest's keys, vocabularies and digest in the same commit.

A consumer rejects unknown keys, missing required keys and unknown vocabulary values, so each of these breaks it. Every changelog entry (`CHANGELOG.md` at the repository root) lists them under one item, **Shape changes**, separately from changes to values.

The rules cover retired operations: a retired operation (an `index.json` entry carrying `retired`) has no value-source file, and no live operation's file names one (`source.operation`, `produced_by`, `handed_over_by[].operation`, `content[].handed_over_by[].operation`, a condition's `resource.operation` or `child.operation`). `value-source-rules.json` says so in `kinds.identity`.

## Order and serialization

`members` follows the order of the inputs in the shape file. `JSON.stringify(value, null, 2)` with one trailing newline; two runs over unchanged input produce identical bytes.

## Open questions

- The credential branches `Key`, `SharedAccessSignature`, `Basic` and `ServicePrincipal` of `fabric/16` and `fabric/20` require neither the secret (`key`, `token`, `password`, `servicePrincipalSecret`) nor its `…Reference` (`keyReference`, `tokenReference`, `passwordReference`, `servicePrincipalSecretReference`). Microsoft's specification makes both optional, and its descriptions ("Use key or keyReference. You can't use both at the same time.") do not say that one of the two is needed. A plan with neither is runnable, and the tenant's refusal reaches the client as a service error. This is not modelled.
- A discriminator value that the contract lists no branch for is added from the enum as a branch with no members (`choicesOf`), which the rules read as a value that carries nothing else: 9 values on 5 choices of 5 operations, among them `Automatic`, `None`, `OnPremisesGatewayPersonal` and `PersonalCloud` for `connectivityType` on `fabric/16`. Whether the service accepts such a value with nothing else is not recorded.
