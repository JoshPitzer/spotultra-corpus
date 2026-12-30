# operation-contract.json

The executable description of one REST operation: where it is sent, every request input, every response the service can return and how the call completes. Spotultra MCP builds and validates requests, and reads responses, from this file together with the enums it names.

Location: `{plane}/{id}/operation-contract/operation-contract.json`, one per operation (1,302). A retired operation (see [index.md](index.md)) keeps its contract byte for byte as it was last live, as the record of what Microsoft published; the format does not change for it. Maintained by `tools/update-operations` (see [CONTRIBUTING.md](../../CONTRIBUTING.md)) and edited by hand where it needs judgement; not a derived file.

## Top-level keys

| Key | Type | Present | Meaning |
| --- | --- | --- | --- |
| `document` | string | always | `"operation-contract"`. |
| `plane` | string | always | `Fabric`, `PowerBI`, `OneLake`, `Kusto` or `Graph` (in-file spelling). |
| `spotultra_id` | string | always | The operation number; equals the folder name. |
| `operation` | string | always | The source spec's operation name (`Datasets_DeleteDataset`). 1,244 distinct: 41 names are used by more than one operation. |
| `method` | string | always | `GET` 521, `POST` 452, `DELETE` 134, `PATCH` 128, `PUT` 53, `HEAD` 14. |
| `path` | string | always | Path template with `{name}` placeholders; never a query string. |
| `host` | string | always | `api.fabric.microsoft.com` (Fabric), `api.powerbi.com` (Power BI), `graph.microsoft.com` (the 3 Graph directory lists), `api.onelake.fabric.microsoft.com` (66 OneLake) or `onelake.table.fabric.microsoft.com` (19 OneLake); or the template `{name}` of a [host input](#host-inputs) (the 2 Kusto operations). |
| `execution_identity` | string | always | Which identity may call it: `either` 1,060, `delegated_only` 236, `application_only` 6. |
| `selector` | object | 142 | [Release flag or request conditions](#operation-selectors) for discovery. |
| `diagnostics` | object | Selected GETs | [Missing-item](cli-operation-bindings.md#missing-item-diagnostics) or [missing-path](cli-operation-bindings.md#missing-onelake-paths) diagnostics for the operation’s own service responses. |
| `effect` | string | 76, all `POST` | `"read"`: a POST that changes nothing, except one whose source bills each request to an item the caller names (`fabric/558`), which stays a write so that it is confirmed. Absent means GET and HEAD are reads and everything else is a write. |
| `transport` | object | 53 | How to encode the request and read the response. See [HTTP transport](#http-transport). |
| `lifecycle_tracking` | object | Fabric 91 and 92 | [Status and result roles](lifecycle-policies.md) for long-running operations. |
| `refresh` | object | 6 Power BI operations | [Model, start or history settings](power-bi-refresh-execution.md) or a reference to the matching workspace operation. |
| `job` | object | Fabric 367, 368, 370, 372 and 375 | [Scheduler settings](fabric-job-execution.md) for running jobs, listing instances, reading an individual instance and scheduling jobs. |
| `workspace` | object | Fabric 113 | `personal.member` names the workspace classification field. Its enum must contain `personal.value`. |
| `shortcut` | object | Fabric 378 | The CLI conflict choice and the matching shortcut read. The query parameter’s enum defines the permitted choices. |
| `host_parameters` | object | 2 | `{members: [request member]}` with exactly one member: the [host input](#host-inputs). Present exactly when `host` is a template. |
| `path_parameters` | object | 1,205 | `{members: [request member]}`. Members appear in the order of the placeholders in `path`. |
| `query_parameters` | object | 486 | `{members: [request member]}`. |
| `header_parameters` | object | 76 | `{members: [request member]}`. |
| `body` | object | 471 | The request body; see below. |
| `response` | object | always | `{variants: [response variant]}`. |
| `concurrency` | object | 3 | ETag handling: `kind` (`etag`), `read` (the operation that supplies the ETag: `plane`, `spotultra_id`, `bindings[{from, to}]`, `etag{source, name}`) and `apply` (`location` `header`, `name` `If-Match`). |

Top-level keys always appear in this order: `document`, `plane`, `spotultra_id`, `operation`, `method`, `path`, `host`, `execution_identity`, `selector`, `diagnostics`, `effect`, `transport`, `lifecycle_tracking`, `refresh`, `job`, `workspace`, `shortcut`, `host_parameters`, `path_parameters`, `query_parameters`, `header_parameters`, `body`, `response`, `concurrency`.

## Operation selectors

The catalog exposes `selector` in search and describe results. The operation ID selects the contract for execution. A selector describes how to distinguish requests. It does not add parameters or override the contract’s request members.

- 46 Fabric contracts form 23 release pairs. For example, `fabric/62` has `{"flag":"preview","value":null}` and `fabric/64` has `{"flag":"preview","value":"true"}`. A string value matches the fixed boolean query in the card and source. A null value means the card has no fixed query. An optional flag can still be caller supplied.
- 11 Fabric Playbook contracts and all 85 OneLake contracts have a `conditions` array. Each condition specifies `location` (query or header), `name` and `operator`. Only `equals` carries a `value`, matching the contract’s fixed value. A `present` condition names a required member. An `absent` condition excludes a member from the selected variant. Empty arrays are meaningful on single-operation OneLake routes.
- The other 1,160 contracts omit the field. Retired contracts retain their selectors for discovery.

A condition can exclude an optional request member that selects a sibling. On `onelake/44`, supplying `action` selects 46 or 47. The rename selector on `onelake/57` excludes `resource`, and the creation selectors on `onelake/60` and `onelake/61` exclude `x-ms-rename-source`. The combination of both fields matches none of those selectors.

## Host inputs

Most contracts name a literal host. A service that has one address per resource, such as the query service of a KQL database, has no such host: its contract takes the address as an input.

```json
"host": "{queryServiceUri}",
"host_parameters": { "members": [ { "name": "queryServiceUri", "type": "string", "required": true, "format": "uri" } ] }
```

- The whole of `host` is the placeholder, and `host_parameters` holds one member of that name: a required `string` of format `uri`, with neither `sensitivity` nor `credential_input`.
- The input's address is `host:{name}` in a request and `host_parameters:{name}` in the value files. Its value is the address with its scheme, `https://…`, without user information, port, query or fragment and with no path; `path` is appended to it.
- Every response variant of such a contract is `terminal`, and it has no `concurrency`, because following a call builds addresses from `host`.
- The MCP sends the request only to an address that the plane's provider settings admit, and asks for no token for any other.
- In the spec copy, `x-spotultra-host` holds the template and the input is a parameter with `in` `host`.

## HTTP transport

The generator copies `x-spotultra-transport` from the operation in the authoring spec to `transport`. Include only the fields that apply. Each mapping must name a declared parameter or XML member.

| Field | Meaning |
| --- | --- |
| `path_encoding` | A path parameter marked `segments` preserves slashes between individually encoded segments. This covers OneLake item paths and Iceberg prefixes. |
| `query_serialization` | An array parameter marked `comma` uses one comma-separated value. `repeat` sends a separate key for each value. |
| `continuation_token_only_body` | When true, a later page sends only the pagination token in the request body. |
| `xml_root`, `response_xml_root` | The XML document element for the request or response. |
| `xml_array_items`, `response_xml_array_items` | Maps each wrapped array's dotted member path to the repeated child element. Paths omit the document element. |
| `response_xml_text` | Lists member paths whose value is the text of the containing element. |
| `metadata_header` | The named object parameter supplies Blob metadata. A key such as `proof` becomes `x-ms-meta-proof` with its string value. The bare header is never sent. |
| `zero_content_length` | When true, omit the request body and explicitly send a content length of zero. |
| `empty_response` | When true, successful responses carry headers only. No success variant may have a body. |
| `enforce_artifact_media_types` | When true, accept only the media types declared by the observed status's `private_artifact_output`. |

A status has its own response variant. For example, `onelake/11` returns a result stream on 202 and `onelake/49` acknowledges an append on 202. The append still requires a separate flush.

## Request member

Used in the four parameter sections, in `body.members`, and nested under `items` and `members`.

| Key | Type | Meaning |
| --- | --- | --- |
| `name` | string | Member name. Nested object members of the body are flattened into dotted names (`connectionDetails.path`); 1,008 of 1,989 body members are dotted. |
| `type` | string | `string`, `integer`, `number`, `boolean`, `array`, `object` or `discriminated_scalar`. `dynamic_scalar` is any scalar value (text, number, boolean or null), and only two places hold one: an array's `items` (`fabric/479` and `fabric/488` `inputs[][]`), and a member of an array element's object (`fabric/223` `executionData.parameters[].value`, `fabric/370` and `fabric/515` `parameters[].value`, which take the type of the parameter they set). The generator gives it to a schema marked `x-spotultra-dynamic-scalar` in the spec copy. |
| `required` | boolean | Whether the member must be sent. Every path parameter is required. |
| `format` | string | `uuid`, `date`, `date-time`, `date-time-rfc7231`, `uri`, `byte`, `int32`, `int64`, `double` or `string`. |
| `enum_ref` | integer | The enum (`enum/{n}/enum.json`) that lists its values. |
| `fixed_value` | string | The only value; the caller does not choose it. 172 members: 142 OneLake query and header parameters (`x-ms-version`, `comp`, `restype` …), the `resource` query parameter of the 12 Fabric Playbook section operations (`fabric/888` and `fabric/917` to `927`), `type` (`driver`), `isDownload`, `isPartial` (`true`) and `size` (`1073741824`) of the 3 driver log reads (`fabric/929` to `931`), without which Fabric returns only the first 1 MiB of a log, the `$select` query parameter of the 3 Graph lists, `x-ms-readonly` (`true`) of `kusto/1`, which keeps a query from changing data, `$expand` (`notes`) of `power-bi/235`, without which Power BI leaves out a goal value's notes and the notes list reads as empty, and `accessLevel` (`Create`) of `power-bi/199`, which the service refuses as `View` when it is left out. |
| `items` | object | For arrays: the element, with `type`, `format`, `enum_ref`, `members`, `items`, `min_length`. Every element of an item's `definition.parts` requires `path`, `payload` and `payloadType`, in requests and answers: the generic item operations (`fabric/344`, `365`, `383`) state it for every item type. A test exists only for `payloadType` on a data pipeline, where Fabric refused a part without it (`fabric/200` and `213`); the rest is on the word of those operations. |
| `members` | array | Nested members of an object (10 occurrences; usually flattened instead). |
| `minimum`, `maximum`, `max_length`, `min_items`, `max_items`, `pattern` | number or string | Constraints. A schema marked `x-spotultra-request-pattern` in the spec copy has that `pattern` in place of its `format` in requests, where the source asks for another form than the format's. |
| `min_properties` | integer | On an array's `items` object: the least number of members each element must hold, from the spec's `minProperties`; requests only. Today: `fabric/309` `items[]` and `itemsWithFileSelection[]` (an item is named by `objectId` or `logicalId`). The generator refuses `minProperties` on a request object whose members are flattened, since the contract has no place to carry it. |
| `deprecated` | object | `{reason, replacements?}`, as on a response member: a member that Microsoft documents as deprecated, at any depth (a body member, a member of an array's elements or of a nested object), never on a `discriminated_scalar` or `dynamic_scalar` member. `reason` says what Microsoft says, in a sentence of at most 200 characters; `replacements` (at most 4, `{plane, spotultra_id}`) names the operation that makes the change instead, only where Microsoft names one. Spotultra MCP names the deprecated members a request sends. 18 body members in 6 operations: on `power-bi/30` the `users` and `subscriptions` its body shares with the admin reads (9; Microsoft documents them as empty or to be removed from the response, and says only the name, description, `defaultDatasetStorageFormat` and Log Analytics workspace can be updated; no replacement); the `name` and `connectionString` of data sources on `power-bi/91` and `161` (`datasources[]`) and `power-bi/99` and `171` (`updateDetails[].datasourceSelector`) (8; no replacement named); and the dictionary form of `sparkProperties` on `fabric/269` (1; `fabric/267`). It is a hand-made contract detail, which `tools/update-operations` keeps on refresh. |
| `recursive` | boolean | The member's type refers to itself. |
| `sensitivity` | object | `{kind: "credential", when: "always" \| "uri_has_userinfo_or_query"}`: the value is a secret. |
| `credential_input` | object | `{mode, max_decoded_bytes, sql_token?}`. `mode` `opaque_binding`: the value is supplied through a credential binding, or is a value that carries no secret, not typed in (a required member). `mode` `sql_token`: the member takes only the signed-in user's Azure SQL access token, which the consumer fills in when the request is sent; the client never supplies a value (`sql_token` is then required, and the member may be optional and inside an array's elements, one level deep). `sql_token` on either mode declares that the consumer may fill the signed-in user's Azure SQL access token into the member: `encoding` `token` (the member's value is the token) or `json_text` (the member's value is the JSON text of `template`, an object holding the string `{sql_token}` exactly once where the token goes); `sets` (`[{member, value}]`, members of the same object or array element the consumer sends with exactly those values in the same request, refusing other values); `absent` (members of the same object or array element that must be left out); `present` (members of the same object or array element that must be given). Today: `power-bi/127` `credentialDetails.credentials` (on `opaque_binding`); `power-bi/4`, `144`, `148`, `173`, `199`, `208` `identities[].identityBlob.value`; `power-bi/4` `datasourceIdentities[].identityBlob`; `power-bi/207`, `280` `powerBIReportConfiguration.identities[].identityBlob.value` (with `absent: ["username"]`) and `paginatedReportConfiguration.identities[].identityBlob.value` (with `present: ["username"]`). The spec copies annotate the base declaration (`x-spotultra-credential-input`, in 5 definitions); `sql_token` on `power-bi/127` and the `absent` and `present` lists of `power-bi/207` and `280` are hand-made contract details, since the definitions they sit in are shared with operations or report kinds that do not take the token, and `tools/update-operations` keeps them on refresh. |

## body

| Key | Type | Meaning |
| --- | --- | --- |
| `required` | boolean | Whether a body must be sent (454 true, 17 false). |
| `root` | object | The body's root type: `object` 458, `binary` 5, `string` 6, `array` 2, with `format` and `items` where needed. An object root may carry `min_properties`, from the spec's `minProperties`: the least number of top-level members a sent body must hold (60: 56 Fabric item updates whose request takes `displayName` and `description`, only `description`, or those with one settings object, since Fabric refuses an item update with none (seen on `fabric/151`, `194` and `275`; each evidence says which), `fabric/794` and `fabric/885`, whose spec states it, and the imports `power-bi/195` and `249`, whose body names the file to import). |
| `additional_properties_allowed` | boolean | Always `false`. |
| `members` | array | Request members of an object body (458). |
| `discriminators` | array | Branches selected by a member value: `path`, `ownership` (`person_owned` 96, `derived` 9), `derived_value` (for `derived`: `ById` or `json`), `scope` (for a discriminator inside a branch: `{path, values}`, the enclosing discriminator, listed earlier, and the values whose branch holds this one), `branches[{value, members, required}]`. |
| `required_wrappers` | array | `{path, when}`: a member that must be sent, an object even when empty; `when` is `always` or `parent_present` (whenever the object that holds it is present, in each array element on its own). |
| `member_groups` | array | `{members, choose}`: sibling members of which a request sends exactly one (`choose` `exactly_one`) or at most one (`at_most_one`), wherever their parent object is present. Written only where the operation's spec copy or its `evidence.md` states the rule, as an `x-spotultra-member-groups` annotation on the operation in the spec copy. 12 operations, all with `definition` and `creationPayload`: `exactly_one` on `fabric/230`, `393`, `568` and `589`; `at_most_one` on `fabric/279`, `344`, `411`, `440`, `581`, `658`, `836` and `902`. |
| `inline_binary` | object | `{content_type, input_encoding: "base64", max_decoded_bytes}` for a binary body passed inline (7). `max_decoded_bytes` is the largest size Microsoft's source states for the content, in bytes; it is absent where the source states none (2), and the service then decides. |
| `inline_multipart_file` | object | A multipart file part: `part_name`, `content_type`, `input_encoding`, `max_decoded_bytes` (as for `inline_binary`), `filename_policy{allowed_exact_names, allowed_suffixes}` (1). |
| `wire_format`, `media_type` | string | `xml` and `application/xml` for the 4 XML bodies. For a string request that consumes only `text/plain`, the pair is `text` and `text/plain` (1 body). Send the string as raw UTF-8 bytes, preserving line breaks. For `fabric/134`, omit the body when using `filePath`. |

## Response variant

Each successful response status has its own variant. A GET can also declare an `absent` variant with an exact status and service error code. Fabric 358 uses this for a write precondition. The [CLI recovery rules](cli-operation-bindings.md#absence-and-recovery) cover three additional reads.

| Key | Type | Meaning |
| --- | --- | --- |
| `status` | integer | `200`, `201`, `202`, `204` or `206`; `404` for an `absent` variant. |
| `lifecycle` | object | How the call completes. `kind`: `terminal` (done; 1,280; it may carry `continuation{header, to}`, below; 3), `fabric_core_lro` (Fabric long-running operation with optional `result_status` 200 or 201), `accepted_untrackable` (accepted with no way to follow it; 8), `accepted_with_reconciliation_read` (followed by reading another operation: `read`, or `reads` for candidates, each with `plane`, `spotultra_id`, `target{kind, header, retry_after_header}`, `bindings[{from, to}]`, `completion{path, pending_values, succeeded_values, failed_values, ended_values?}` and, in `reads`, `disposition`; 32). `ended_values` lists the states in which the job has ended without saying whether the request succeeded: following the job stops there, and the outcome stays open. It is left out when there are none, and no state is in two of the lists. `fabric/369` has it: a run whose cancellation was accepted can end as `Completed`. A binding's `from` may name a member of the accepted response body (`response:id`) or one of its headers (`response_header:requestid`). A `read` without `target` is composed from its `bindings` alone and may carry `result{plane, spotultra_id, bindings}`: the read that fetches the outcome once `completion` reports success, its `bindings` taking the status read's own request inputs (`path:exportId`; `power-bi/207`, `power-bi/280`, `power-bi/61`). A `target` with `origin` `contracted` takes the `Location` header only as a statement of the read's path: its scope and identifier must agree with the bindings, its host must be the read's own or one the MCP's provider settings allow, and the read is sent to the read's contracted host; a reply without a `Location` is followed from the bindings alone (`power-bi/111`, `power-bi/184`, whose standard refresh returns none). A `read` may state `poll_delay_seconds`, the wait before each read when the service states none (15 for the Power BI refreshes, `power-bi/111`, `113`, `184` and `186`). `pending_values` and `failed_values` may be empty; `succeeded_values` may not. A variant of a status read whose lifecycle reads that same operation is a pending answer, whatever its body says (the `202` of `power-bi/113`, `186`, `212` and `284`). It may stand on any success status: the `201` of `fabric/429`, whose endpoint is still provisioning, and the `200` of `fabric/265`, `power-bi/195`, `217` and `249`. `completion.path` names a body member (`response:status`) or a response header of the read (`response_header:x-ms-copy-status`). A `read` may carry `initial`, the place in the first answer that may already give that state (a succeeded or failed value there settles the outcome with no read), and `match{from, to}`, a value of the first answer that the read's answer must repeat before its state counts (the copy id of `onelake/18`, read through `onelake/44`, and the target version of `fabric/265`, read through `fabric/246`). The linked read is a GET or a HEAD. A `terminal` answer with `continuation` is complete only when the named response header is absent; with it the request succeeded, the action is unfinished and the same operation is sent again with the token in the input `to` names (`onelake/42`, `onelake/57`). Where these lifecycles come from is described below the table, `absent` (the resource does not exist: only on a GET, with `error_codes`, the service error codes that mean it, matched among the codes the error body carries, never a code also given when something else is missing; the variant has no other key; a write precondition that reads the operation then sends the write without `If-Match`, and a plain call still reports an error). |
| `root` | object | Root type of the body: `object`, `binary`, `string` or `array`. Absent when the source declares no body: that is not a statement that the service sends none, and Spotultra MCP sets a body that arrives aside. `transport.empty_response` explicitly declares a headers-only response. |
| `members` | array | Response members: `name`, `type`, `always_present`, and optionally `format`, `enum_ref`, `items`, `members`, `recursive`, `nullable`, `name_semantics` (`literal`), `aliases`, `coercion`, `sensitivity`, `deprecated` and constraints. Nested members are flattened into dotted names like request members. `coercion` states that the service may also write the member as a string: `canonical_base10_integer_string` on an `integer` (a base-10 integer), `canonical_boolean_string` on a `boolean` (`true` or `false`). `aliases` lists other names the service uses for the member. `deprecated` (`{reason, replacements?}`) marks a member that Microsoft documents as deprecated: `reason` says what Microsoft says, in a sentence of at most 200 characters (including where Microsoft's own example contradicts it), and `replacements`, where Microsoft names any, lists the operations to use instead as `{plane, spotultra_id}` (the same form as `lifecycle.read`; at most 4). Request members carry the same key (see Request member above). 161 response members in 56 operations: in Power BI (53), the embedded `users` and `subscriptions` of reports, dashboards, datasets and dataflows, the workspace's own `users` on `power-bi/28` and `29`, the subscribers (`users`) of email subscriptions, and the `name` and `connectionString` of data sources; in Fabric (3), the dictionary form of `sparkProperties` on `fabric/253`, `268` and `269`. It is a hand-made contract detail, which `tools/update-operations` keeps on refresh. |
| `pagination` | object | How to read further pages: `collection_path`, `continuation_token_path`, `continuation_uri_path`, and `token_query_parameter` or `token_body_member`; rarely `continuation_mode`, `token_transform`. 176 variants. |
| `discriminators` | array | As for the body, with `ownership` always `derived`; branches may carry `member_types[{path, type, format?, items?}]`: the type a member has in that branch, for a member of type `discriminated_scalar`, or for an array whose `items` has the type `discriminated_items`. For such an array `type` is `array`, and `items` (`type`, `format?`, and `items` where an element is itself a list) describes its elements. In `fabric/301` the `values` of a filter are numbers, texts or pairs of numbers, by its `operatorType`. The arrays are in 2 contracts, `fabric/297` and `fabric/301`. |
| `headers` | object | `{members: [{name, type, always_present, format?, additional_properties_type?}]}`. |
| `nullable_containers` | array of string | Response containers that may be `null`. |
| `result_collection` | object | `{collection_path}`: the array that holds the result records. |
| `private_artifact_output` | object | The body is a file: `maximum_bytes`, `allowed_media_types`, `logical_filename`. |
| `names_by_opening` | array | `{opening, filename}`: the name a downloaded file is saved under when its content begins with `opening`, after a byte order mark and white space. The first entry that matches counts, and a name the service sends goes first. Only beside a binary `root`, for an operation whose documented media types do not tell its kinds of file apart. Written as `x-spotultra-names-by-opening` on the response in the spec copy. 2 variants: `power-bi/206` and `279`, where `<` names a paginated report and `PK` an interactive one; each `evidence.md` says what was seen (check `names-by-opening`). |
| `wire_format`, `media_type` | string | `xml` and `application/xml` for 8 XML responses. |

Request and response members address each other as `{section}:{name}` (`path:workspaceId`, `query:jobType`, `response:status`, `location:query:jobType` for a value taken from a `Location` header, `response:id` for a value taken from the accepted response body).

Where a success answer's lifecycle comes from:

- `x-spotultra-tracking` on the spec copy's operation: an object keyed by status (`"202"`, `"200"`, `"201"`), each value the lifecycle exactly as the contract carries it. The contract generator copies it into that status's variant. `node tools/job-tracking/cli.mjs build` writes it from `tools/rulings/job-tracking-rulings.json`; it is never written by hand.
- `x-spotultra-reconciliation-reads` on the spec copy's `202` response, for the 13 Fabric job runs: a list of the reads that follow the job (`target_plane`, `target_method` and `target_path` naming the read, `bindings`, `disposition`, `completion`, and the `location_host`, `location_template` and `location_query` of the `Location`). The contract keeps its `read` (one entry) or `reads` (several), and `job-tracking check` requires it to name the same operations with the same `bindings`, `completion` and, in `reads`, `disposition`.
- An upstream long-running flag (`x-ms-long-running-operation`, `x-ms-fabric-sdk-long-running-operation`) gives `fabric_core_lro` on the `202`; a read that returns a binary artifact directly on `202` is `terminal`. Any remaining `202` is `accepted_untrackable`, and any other status `terminal`.

A producer selects the [Fabric tracking reads](lifecycle-policies.md) through `response.variants[].lifecycle.kind` set to `fabric_core_lro` on its 202 response. Its optional `result_status` selects the terminal response schema to use. Without it, a successful status read completes the call.

### Recovering an uncertain write

An accepted write can opt into verification with `recover_uncertain_write: true` on its single `lifecycle.read`. The job-tracking ruling supplies this flag. The read must use a contracted Location, preserve every original path binding, and bind exactly one declared response header to a required UUID path parameter of a GET on the same plane and host. A tracking binding by itself does not enable recovery.

For `power-bi/111` and `power-bi/184` the header is `RequestId`. It identifies the refresh in `power-bi/113` or `power-bi/186`, respectively. If an uncertain response carries a usable ID, MCP can check that exact refresh before considering a retry. Missing or malformed IDs and inconclusive reads leave the write unresolved. A confirmed pending refresh can be followed, and a confirmed failed or cancelled refresh retains its failure outcome.

## Invariants

All of these hold today. `tools/check-corpus` enforces those that name a check.

- `plane` and `spotultra_id` match the folder; `document` is `operation-contract` (check `documents`).
- `path` has no `?`. The placeholders in `path` are exactly the `path_parameters` members, in order, and the placeholder in `host`, where it is a template, is the `host_parameters` member (check `contract-path`).
- `effect` appears only on `POST`.
- A Fabric `beta` or `preview` query member (103 operations, all booleans) has no `fixed_value`. Where it is required (100 operations), the value the operation needs is fixed by the `?{flag}={value}` that ends its cards' front matter `path` (see [cards.md](cards.md)). In 3 it is an optional `beta` member that the caller sets, with no flag in the front matter `path`: `fabric/32`, `fabric/317` and `fabric/827`.
- The method, path, plane and ID match a unique source operation. Selectors distinguish operations sharing a method and path (check `routing`).
- `operation` and `execution_identity` equal the ones in `execution-identity.json` (check `execution-identity`).
- Every `enum_ref` names an existing enum whose `type` equals the referencing member's `type` (check `enum-refs`).
- Cross-operation references (`concurrency.read`, `lifecycle.read`, `lifecycle.reads[]`) name existing operations.

## What the MCP does with it

- **Catalog** (`packages/server-core/src/catalog/entry.ts`): when the server starts, parses every contract as JSON and keeps `plane`, `operation`, `method`, `path`, `host`, `execution_identity`, `effect` and the query members' `name` and `type`, plus the SHA-256 of the file (`contract_sha256`, shown as `operation_sha256`). `effect` and `method` decide whether the operation is a read or a write; writes must be composed before they are sent. A contract that is not valid JSON fails catalog creation, which refuses an install or update.
- **Loader** (`packages/server-core/src/contracts/loader/document.ts`): every time an operation is described, given a form, composed, sent or called, the contract is loaded strictly. `document` must equal `operation-contract` exactly (`packages/server-core/config/shared/contract.json`). Every object has a closed key set (`packages/server-core/config/contracts/grammar.json`), and vocabularies such as `execution_identity` and member `type` are closed lists. Any other version, key or value fails that one operation with `operation_contract_invalid`.
- **Resolver** (`packages/server-core/src/execution/resolve.ts`): refuses the operation when the file's SHA-256 differs from the one read at startup (`operation_contract_changed`), when `plane` does not match the provider table in `config/execution/settings.json` (`operation_catalog_invalid`), or when `https://{host}{path}` is not on that plane's allowed origins (`operation_endpoint_refused`). It then reads every enum the contract names.
- `operation_describe` returns the whole contract as parsed JSON.
- Size limit: 1 MiB per file (`packages/server-core/config/shared/limits.json`). The largest today is `fabric/301`, 107,427 bytes.

## Example

`power-bi/92/operation-contract/operation-contract.json`, complete:

```json
{
  "document": "operation-contract",
  "plane": "PowerBI",
  "spotultra_id": "92",
  "operation": "Datasets_DeleteDataset",
  "method": "DELETE",
  "path": "/v1.0/myorg/datasets/{datasetId}",
  "host": "api.powerbi.com",
  "execution_identity": "delegated_only",
  "path_parameters": {
    "members": [
      {
        "name": "datasetId",
        "type": "string",
        "required": true
      }
    ]
  },
  "response": {
    "variants": [
      {
        "status": 200,
        "lifecycle": {
          "kind": "terminal"
        }
      }
    ]
  }
}
```

## Open questions

- `operation` is not an identifier: 41 names are used by more than one operation (`Workspaces_ListWorkspaces` is both `fabric/105`, the admin list, and `fabric/106`, the caller's list).
- Naming is not uniform: most names are `Group_Action`, 92 Fabric names end in `_(beta)` or `_(preview)`, and `power-bi/289` and `power-bi/290` use a generated name, `api.powerbi.com.power-bi.datasets.executedaxqueries`.
- The meaning of each key here comes from the key names, the corpus values and the MCP loader. There is no separate written specification of this format, and the MCP grammar in `packages/server-core/config/contracts/grammar.json` is the only list of allowed keys.
