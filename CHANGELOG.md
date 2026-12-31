# Changelog

Every change to corpus content is recorded here, newest first. Installed copies get these changes in a published version of the npm package `spotultra-corpus`. When a version is published, its number is added to the heading of the newest entry it contains (`## YYYY-MM-DD (0.1.0)`), and it holds every entry from there down.

Each entry is headed by its date, opens with one or two sentences on what changed and how many operations and files it touched, and then has two parts:

- **Shape changes**: anything that changes a file format, a key or a behaviour-driving vocabulary, "None" when there are none.
- **Value changes**: changes to values within the existing shapes.

Changes outside the corpus content (tools, docs, repository files) are mentioned in the opening sentences only when they matter to someone reading the corpus.

## 2026-12-31 (0.3.0)

The package now ships the files SpotUltra CLI reads: the profiler's source files and notebook, the report templates with their preview and visual definitions, and the names and settings the CLI shares with the MCP. `cli/` in the package grows from five files to 129. The CLI's own guides, help and messages moved to the CLI's repository. No operation, enum or item definition changed.

- **Shape changes**: None in the files the MCP reads.
- **Value changes**
  - `cli/` ships whole: `profiling/`, `profiling-kit/`, `settings/`, `exchange/` and `model/`. SpotUltra CLI 0.5.0 reads them from the installed corpus and needs this version.
  - The `release_adapter` profiling style is removed from the profiling notebook, its settings and its guide. No shipped source file used it.

## 2026-12-29 (0.2.0)

Live tests corrected eight item definitions and the operations that create, run and schedule those items, and four operations were added: the activities of a pipeline run and three reads of a Spark driver log. The update changes files of 98 operations (83 Fabric, 15 Power BI), 8 item definitions and the pages of the Microsoft servers. The corpus now holds 1,302 operations, 1,273 of them live. The MCP build that reads these changes ships with them: MCP 0.8.0 accepts this corpus, but its query tool and 13 operations stop working there (see [compatibility](docs/compatibility.md#the-update-is-accepted-and-some-operations-stop-working)).

- **Shape changes**
  - A `what-it-does.md` card can carry `note`: what to know before sending the operation. 40 operations carry one ([cards](docs/formats/cards.md)).
  - A contract's `lifecycle.read` can carry `ended_values` in its `completion`: states in which the job has ended without deciding the request. `fabric/369` carries it.
  - A `200` answer can carry `names_by_opening`, which names a downloaded file by how it begins. `power-bi/206` and `279` carry it.
  - `job` can have the role `schedule`, whose job types may have `parameter_name`. `fabric/372` and `375` carry it.
  - `private_artifact_output` can carry `text`, for a download that is read as text. `fabric/929`, `930` and `931` carry it.
  - A `service_refusals` entry states either `http_status` or `accepted_then_failed`, for a value the service accepts and then fails on. `fabric/515` carries the second.
  - A route in `servers/microsoft/query-languages.json` can carry `remedies`: an error text, the operation that helps and the reason. The SQL route names `fabric/633`.
- **Value changes**
  - New operations: `fabric/928` lists the activities of a pipeline run, and `fabric/929`, `930` and `931` read the driver log of a session of a notebook, a Spark job definition and a lakehouse.
  - Item definitions 1 (Spark job definition), 4 (copy job), 8 (data pipeline), 9 (Dataflow Gen2), 28 (notebook) and 41 (paginated report) state the forms that ran in live tests, what an update keeps, and the mistakes that lose data, such as resetting a copy job with SCD2. The variable library and environment definitions are corrected too.
  - The eleven Livy operations use a new enum with the states Fabric returns.
  - The start and end of a schedule are in its `localTimeZoneId`, not in UTC.
  - The ID of a created materialized lake view schedule, domain, connection, semantic model or bulk-imported item is handed over to the later operations that take it.
  - The OneLake server page names the workspace and item IDs in `context` only, and the server pages name the fields of a catalog search result as the MCP's table shows them.

## 2026-12-27

A plan can now use the run or refresh it started in its next step for a dbt job and for any Power BI refresh, also one started without settings. Live tests also corrected three item definitions. The update changes files of 12 operations (4 Fabric, 8 Power BI) and 3 item definitions. The MCP build that reads these changes ships with them: MCP 0.8.0 accepts this corpus, but the four refresh operations `power-bi/111`, `113`, `184` and `186` stop working there (see [compatibility](docs/compatibility.md#the-update-is-accepted-and-some-operations-stop-working)).

- **Shape changes**
  - A contract's `lifecycle.read` can carry `poll_delay_seconds`: the wait before each status read when the service states none. `power-bi/111`, `113`, `184` and `186` carry it, with 15 ([operation contract](docs/formats/operation-contract.md)).
  - A `read` whose `Location` has `origin` `contracted` is also followed when the reply has no `Location`, from its `bindings` alone.
  - The `hand_over` rules text says what a `header:Location` hand-over gives when the reply has no `Location` (`rules_sha256` updated).
- **Value changes**
  - `power-bi/111` and `184` declare the `RequestId` response header and take the refresh ID from it instead of from `x-ms-request-id`. Microsoft's reference does not list this header. In live tests every accepted refresh returned it, and a refresh without settings returned neither `x-ms-request-id` nor a `Location`.
  - `refreshId` of `power-bi/112`, `113`, `185` and `186` was a gap that blocked a plan. It is now an identity from the refresh history (`power-bi/110`, `183`), and the refresh starts hand it over to the two details reads.
  - `fabric/196` (run a dbt job) also accepts the generic job address, which the service returned in live tests, and is followed through `fabric/368` or `674`. It hands its run over to both.
  - The cancels `fabric/369`, `power-bi/112` and `185` leave out jobs and refreshes that have ended, which the service refuses to cancel. A start that a plan follows to its end is no longer handed over to a cancel: 11 links to `fabric/369` are removed.
  - Item definitions: a copy job from a lakehouse table needs `typeConversionSettings`, an environment's limits depend on the node size of its pool, and a dataflow can write to a lakehouse through a `Lakehouse` connection.

## 2026-12-26 (0.1.0)

Added item definitions: what to send as the definition of each of 49 Fabric item types. Live tests of these also corrected operation contracts. The update changes files of 250 operations (236 Fabric, 13 Power BI, 1 OneLake), among them 144 contracts and 171 value-source files. The corpus still holds 1,298 operations, 1,269 of them live. The MCP build that reads these changes ships with them: MCP 0.7.0 accepts this corpus, but 104 operations stop working there (see [compatibility](docs/compatibility.md#the-update-is-accepted-and-some-operations-stop-working)). The corpus is now the npm package `spotultra-corpus`, with its own version, and the MCP installs it from npm instead of from this repository.

- **Shape changes**
  - `items/` is a new folder. `items/index.json` lists the item types, and `items/definition/{n}/` states the files a definition takes, what the structured ones hold and what an update keeps or removes, with the evidence ([format](docs/formats/items.md)).
  - A value-source `content` entry can carry `definition_ref`, the number of the item definition its input takes, and `replaces` when the operation replaces the definition of an existing record. 98 operations carry `definition_ref`, 49 of them with `replaces`.
  - A value-source entry of kind `fixed_values` can carry `alone`: the values with which a request gives no other member of the same object. `power-bi/109` and `power-bi/182` carry it.
  - `member_groups` takes a second `choose` value, `at_most_one`. 12 operations carry `member_groups`, up from 2: 4 with `exactly_one` and 8 with `at_most_one`.
  - A discriminator branch's `member_types` can describe an array and its elements (`fabric/297` and `fabric/301`).
  - `dynamic_scalar` is also the type of `parameters[].value` in `fabric/370` and `fabric/515`.
  - `form` has new named forms for times, durations, table paths and names ([value-source format](docs/value-source-format.md)).
- **Value changes**
  - `service_refusals` is recorded for 59 operations, up from 7, such as definition formats that Fabric's specification lists and the service refuses.
  - 75 `POST` operations are marked as reads, up from 67.
  - `path`, `payload` and `payloadType` are required on every part of an item's definition.
  - Name rules, schedule times, run parameters and reply shapes are corrected where live tests or the source showed another form.
  - The cards of definition updates say what an update keeps and what it removes.
  - The `onelake` server page says to list a folder once and read all the files a job needs in one turn.

## 2026-12-22

Added two operations on a new `kusto` plane, `kusto/1` (run a KQL query) and `kusto/2` (run a management command), and changed the Microsoft service error profile. The corpus now holds 1,298 operations, 1,269 of them live. The MCP build that reads these changes ships with them: MCP 0.6.0 refuses this corpus at install and update, because it approves the previous service error profile by digest.

- **Shape changes**
  - A contract can take its host as an input: `host` is a template and `host_parameters` holds its one member ([host inputs](docs/formats/operation-contract.md#host-inputs)). The value files name it `host_parameters:{name}`. The two `kusto` operations use it.
  - `kusto` (in-file spelling `Kusto`) is a new plane in `index.json` and a new plane folder.
  - `servers/microsoft/query-languages.json` is a new file. For SQL, KQL and DAX it states the server tool or operation that runs a statement, how its inputs are filled and how its result is read.
  - `servers/microsoft/service-errors.json` gains the message path `error.@message` and, for Power BI errors, `error_path`, `message_code` and `markup`, so that Kusto's and Power BI's own explanation of a failed query is read.
- **Value changes**
  - Every Microsoft server page lists the parameter names of its tools and how to open a tool's full page.
  - The `powerbi` `ExecuteQuery` page states that at most 1,000 rows are returned, whatever `maxRows` asks for.

## 2026-12-21

Updated the value-source files of 349 operations (219 Fabric, 72 Power BI, 55 OneLake, 3 Microsoft Graph), the shared rules file and the value-source rulings. Every list a live operation returns is now declared, whether or not another operation reads it.

- **Shape changes**
  - A `lists` entry whose `key` is not one member can carry `own_id`: the members that hold the record's own ID, from a `list_names` ruling ([value-source format](docs/value-source-format.md#a-record)). It is used to filter only, never to identify, deduplicate or merge records. 18 operations carry it. An MCP that does not read `own_id` accepts the update but cannot plan those 18 operations, so the corpus and the MCP build that reads it are updated together.
  - The shared rules file says that a condition on `id` means the record's own ID, whatever its member is called, and that condition names are matched exactly first, then ignoring case.
- **Value changes**
  - 341 lists are declared on 317 operations, up from 246 on 241. 12 operations declare more than one list, up from 2.
  - A list whose key is one member offers a condition on that key.
  - An input whose `records` rules do not take the type of item a create makes no longer names that create as a source of its ID.
  - `restates` is declared on 83 members of 79 lists, up from 80 on 76.

## 2026-12-20

Updated the value-source files of 656 operations (490 Fabric, 118 Power BI, 45 OneLake, 3 Microsoft Graph), the shared rules file and the value-source rulings. Every request member that is not required now states what the service does when it is left out.

- **Shape changes**
  - A record that is not required, except a runtime value, carries `if_omitted` in exactly one form: `{ value }`, `{ from }`, `{ effect }` or `{ documented: false }`, with its `basis` and, on the first three, the `evidence` quoted from the source ([value-source format](docs/value-source-format.md#leaving-an-input-out)). A required record and a runtime value carry none. 2,959 records carry it: 265 `value`, 238 `effect`, 2,456 `documented: false`, and no `from`. 2,941 rest on a ruling and 18 on a `default` keyword in the source specification (`rule:source-default`). The MCP reads value-source files against a closed shape and requires the statement, so the corpus and the MCP build that reads it are updated together.
  - The shared rules file gains the `if_omitted` rule text.
  - The value-source rulings gain the `omissions` group, 2,304 rulings, and each ruling there and each `list_reach` ruling records in `reviewed` the digest of the text it was decided on: the member's description, the descriptions of its allowed values and of the members that enclose it, and every sentence of the operation's description and evidence card that names it or a member enclosing it. The derivation fails when an optional member has such text and no ruling (`omission_unreviewed`), and when that text has changed since the ruling was made (`omission_review_stale`).
- **Value changes**
  - `onelake/72` no longer carries a `reach` rule: its `recursive` input is required, and a `list_reach` ruling is no longer applied to a required input. `LR-RECURSIVE` applies where an operation takes both `recursive` and `rootFolderId`, the 61 Fabric lists it covered before.

## 2026-12-19

Updated the value-source files of 76 operations and the shared rules file. A list now states which field of its records repeats one of the request's path inputs.

- **Shape changes**
  - A `lists` entry can carry `restates`: each entry names a record `member`, the path `input` it repeats, and its `basis`, with `evidence` where the rule derived it or a `reason` where a ruling declares it ([value-source format](docs/value-source-format.md#a-record)). 80 members are declared on 76 lists: 63 by the rule `restated-input` and 17 by 16 `restated_inputs` rulings. The MCP reads value-source files against a closed shape, so update the MCP to a build that accepts `restates` before updating the corpus.
- **Value changes**
  - None.

## 2026-12-18

Updated 162 files in 79 operation folders, enum 177's mapping and `index.json`, from a live test of every in-scope operation. Request contracts now carry `minProperties`, and contracts, value sources and cards are corrected where the service refused what the spec allows.

- **Shape changes**
  - Request contracts can carry `min_properties`: on an object body root (58 operations: 56 Fabric item updates, which Fabric refuses with no field, and `fabric/794` and `fabric/885`) and on an array's `items` object (`fabric/309`). The MCP loads contracts against a closed grammar, so update the MCP to a build that reads `min_properties` before updating the corpus.
- **Value changes**
  - `fabric/48`, `49`, `50` and `56` require their workspace ID lists, with at least one entry.
  - `fabric/497` no longer declares ETag concurrency, since `fabric/496` returns no ETag.
  - `power-bi/199` takes its own request body, with `accessLevel` fixed to `Create` and `datasetId` required. Enum 177 no longer maps it.
  - The value sources of `fabric/6`, `143` and `261` take new names instead of existing records. `fabric/291` takes only custom-endpoint destinations. `fabric/344` has a value source and its card states the refused AnomalyDetector type.
  - Cards and evidence state service refusals the spec leaves out: an empty Graph QuerySet cannot be updated (`fabric/337`, `340`); a cross-workspace tile clone needs `targetReportId` (`power-bi/88`, `147`); a share needs an asset, a recipient and a policy, its recipients need read access to every asset, and its last asset is removed only by deleting the share (`fabric/845`, `846`, `906`, `908`); and published data agent reads need a published agent (`fabric/684`, `689`).

## 2026-12-16

Updated eight files across four operations and three enum reference files. The corpus now publishes the three cross-plane list relationships with their owning operations and removes the standalone `in-kind-lists.json` file.

- **Shape changes**
  - Moved the shared rules file to `planning/value-source-rules.json`. Its content and the `rules` reference on all 1,267 live operations are unchanged. Use the corresponding MCP build for installation and planning.
  - [In-kind reads](docs/value-source-format.md#in-kind-reads) are declared in `lists[].in_kind` in each originating operation’s value-source document. Use an MCP build that reads these declarations.
  - The Power BI capacity lists `power-bi/9` and `power-bi/75` expose the optional `users` array. The admin list `power-bi/9` also exposes the optional string `azureResourceId`.
- **Value changes**
  - `power-bi/75` supplements its records from `fabric/1` in one direction. Deployment pipelines use both directions between `fabric/27` and `power-bi/252`.
  - Capacity user fields reuse enums 166 and 168. The admin list uses the existing Azure Resource Manager identity rule for `azureResourceId`.

## 2026-12-15

Updated 1,470 files in 1,267 operation folders, including transport declarations for 53 operations and history rules for 65. Six shared files under `cli/` and `servers/microsoft/` supply CLI mappings, model queries and service diagnostics.

- **Shape changes**
  - Removed the optional root file `capability-gaps.json` and its dedicated validation rules.
  - The six [Power BI refresh contracts](docs/formats/power-bi-refresh-execution.md) for model reads, refresh requests and history declare how the CLI selects and tracks refreshes in team workspaces and My Workspace.
  - The history contracts for `power-bi/110` and `power-bi/183` now declare the optional integer `id` seen in live responses. It identifies a history entry separately from the string `requestId`.
  - The [Fabric job contracts](docs/formats/fabric-job-execution.md) for `fabric/367`, `368` and `370` declare scheduler job types, parameter encodings and job instance fields.
  - [CLI bindings](docs/formats/cli-operation-bindings.md) in `cli/exchange/operations.yaml` reference operation IDs and share input mappings across workspace variants. The contracts supply names and paths.
  - Each live operation declares [delegated scopes](docs/formats/operation-permissions.md) in its own `execution-identity.json`. A missing declaration prevents catalog loading.
  - A single reconciliation read can declare `recover_uncertain_write: true`. The job-tracking rules enable this on `power-bi/111` and `power-bi/184` so the client can check a specific refresh after an uncertain write. Update MCP before installing these two contracts.
  - The [tracking contracts](docs/formats/lifecycle-policies.md) on `fabric/91` and `fabric/92` define status and result handling for 221 long-running Fabric operations.
  - Eighteen reads declare missing-item diagnostics and `onelake/43` declares a missing-path diagnostic. Separate 404 lifecycle rules on `fabric/353`, `fabric/381` and `power-bi/164` limit how the CLI interprets absence.
  - The workspace and shortcut contracts declare personal workspace classification and shortcut conflict handling. Shared CLI files define deployment roles, schedules, response projections and four model queries. MCP requires the service profile in `servers/microsoft/service-errors.json`.
  - Child-list relationships can declare `ordering` and `coverage`. Ordered conditions can declare `comparison` with a quantity, unit, semantics and precision. The generator applies these fields from `list_history` rulings.
  - Three Fabric and 50 OneLake contracts now carry `transport` declarations for request encoding, XML layout, empty bodies, media checks and pagination. Use an MCP release that reads these declarations before updating the corpus.
  - The `x-ms-meta` input on OneLake 13, 14, 15, 17, 18, 23 and 33 now takes a map of names to strings. Four OneLake binary requests now declare `inline_binary`, including decoded size limits where applicable.
- **Value changes**
  - The summaries for `fabric/384`, `fabric/576`, `power-bi/192` and `power-bi/245` distinguish permission inspection, workspace roles, semantic model grants and direct item sharing.
  - Both refresh history lists now show the numeric ID. CLI refresh matching requires a unique request ID match when one is available. Otherwise the policy allows a single new API refresh of the expected type within a history window that covers the previous baseline.
  - Notebook runs send typed strings and pipeline runs send plain strings. The CLI uses the six job states classified by `fabric/370` when reading job history and details through `fabric/367` and `fabric/368`.
  - The 34 CLI roles include 11 My Workspace variants. All 45 bindings preserve the operation IDs, names, paths and 128 input mappings previously shipped with MCP.
  - Of the 1,267 live operations, 1,181 specify delegated scopes, 2 inherit them, 2 explicitly require none, 6 require an application identity and 76 leave scopes unspecified. Retired operations have no entry.
  - The refresh histories `power-bi/110` and `power-bi/183` and job history `fabric/367` describe six UTC timestamps. Their 62 parent lists now carry the rules for selecting the newest record and deciding whether a count is conclusive. The rules preserve the existing history limits.
  - `onelake/11` declares the 202 binary result alongside 200 and 206. Each accepts Avro or octet-stream content. The generator preserves the transport settings and the binary response declarations.
  - `onelake/59` accepts the optional deletion selector `?deletionid=<id>`. A path in this header fails validation before dispatch.
  - `fabric/369` now reports success only when the job reaches `Cancelled`. The original run request still reports a cancelled job as unsuccessful.
  - `fabric/558` now exposes each generated query and its status in `kqlQueries[]`. The documented top-level `kqlQuery` and `error` fields remain available.
  - `onelake/44` now exposes `x-ms-meta-*` headers alongside `x-ms-properties`. The generator preserves the metadata collection's string value type.
  - `power-bi/37` now requires both the workspace name and the owner email address when restoring a deleted workspace.

## 2026-12-14

Updated two operations across eight corpus files to reflect live OneLake lease acquisition and paginated report creation.

- **Shape changes** — None.
- **Value changes**
  - DFS lease acquisition (`onelake/52`) requires the proposed lease ID and duration, permits omission of the current lease ID, and accepts HTTP 200 and 201 as terminal successes.
  - Paginated report creation (`fabric/677`) guidance now directs callers to omit `definition.format` and supply the RDL part using the display name followed by `.rdl`. The shared format enum remains unchanged.

Updated seven Fabric operations across 19 corpus files to match observed request requirements and successful responses.

- **Shape changes** — None.
- **Value changes**
  - Airflow settings updates (`fabric/139`) require an explicit `triggerers` value alongside both settings arrays.
  - Digital Twin Builder Flow creation guidance (`fabric/230`) explains how SpotUltra derives `referenceType` from the builder and workspace IDs.
  - Restore point updates (`fabric/672`) accept a null description in the immediate response while still requiring the field.
  - Materialized lake view execution definitions (`fabric/707` through `fabric/710`) accept null settings, environment and extended lineage containers and a null selection in All mode. Request requirements are unchanged.

Updated eight operations across 27 corpus files. The generator now preserves plain-text request metadata for string bodies that consume only `text/plain`.

- **Shape changes** — `fabric/134` uses the new request `wire_format` value `text` with `media_type` set to `text/plain`. This requires a compatible MCP reader and serializer. The existing `filePath` alternative remains available.
- **Value changes**
  - Mounted factory creation (`fabric/490`) requires a nonempty definition with a path, payload and payload type for each part.
  - Tile cloning (`power-bi/88`) excludes explicitly read-only source dashboards during record selection.
  - OneLake guidance distinguishes Blob upload, rename and DFS file creation (`15`, `57`, `61`). Append and flush (`49`, `50`) describe compatible files and byte offsets.

Corrected seven Fabric and Power BI operations and updated three related job lookups across 34 files. The generator now preserves pagination policies declared in the source.

- **Shape changes** — None.
- **Value changes**
  - Fabric operation status accepts null progress. Dataflow parameters accept a null description while still requiring the field.
  - Copy Job reset accepts an empty success or a typed status envelope. Copy Job execution tracks both the generic item and Copy Job status routes.
  - Power BI admin requests for unused artifacts, user artifact access and user subscriptions decode and quote continuation tokens before requesting the next page.

Updated 141 Fabric, 30 Power BI and 10 OneLake operations across 400 files, including contracts generated from shared definitions. The changes cover 113 reviewed operations and 68 related operations that use the same definitions or lookups.

- **Shape changes** — None. The contracts use existing fields and annotations.
- **Value changes**
  - Fabric now accepts observed nulls and sparse responses, reads the semantic view collection from `data`, and distinguishes eligible billing items, destinations and identity targets. Workspace relation creation accepts only `Base` and `Branch`. Git status preserves a null workspace head before the first pull.
  - Power BI accepts compact table results without relaxing table inputs, treats cancelled refreshes as terminal failures, corrects workspace scope guidance, and rejects unsupported app principals for dataset access changes.
  - OneLake declares partial downloads with the same artifact protections as full downloads. It corrects append and empty responses, lease requirements, delegation key timestamp precision and handling of sensitive signing values.

## 2026-12-13

Corrected six Fabric connection operations, two copy job operations and one warehouse restore point operation across 33 files, including nine contracts, four source definitions, nineteen cards and the index.

Let a plan name OneLake tables, files and folders, and the lakehouses that hold them, by name, for shortcuts, data access roles, data shares, table loads, Direct Lake models and the OneLake file operations. A table named without its schema is found in `dbo` first and then in the item's other schemas. A file or folder may be named by its plain name. A shortcut's destination folder defaults from the destination lakehouse's `defaultSchema`. A lakehouse's SQL analytics endpoint no longer competes with the lakehouse for its name. 46 operations changed (14 Fabric, 32 OneLake) in 494 files: 48 operation files, `value-source-rules.json` and 445 server notes. The server notes under `servers/microsoft/` now send names that feed a REST operation to `spotultra/api-operations` `operation_plan`, and their 678 `spotultra_call` examples no longer carry `"mode":"call"`, which the gateway refuses. The new value-source forms need the Spotultra MCP release from `worktree-main-1212` (`88d6bae` or later): an earlier MCP checks value-source files against closed shapes and refuses these keys. [docs/value-source-format.md](docs/value-source-format.md) describes the new forms.

- **Shape changes**:
  - New record kind `from_inputs` (`source: {parts, separator}`): the value is other required inputs of the same request joined.
  - A `person` record may carry `lookup`, either `{source}` or `{any_of: [source, …]}`. The person may name a record of the source list instead of stating the value. With `any_of`, the consumer reads every source that fits the match. A record found in only one list is the value; records in several lists are candidates for the person, and nothing is picked.
  - A `person` record may carry `default {when?, record: {source, identity_from}, parts, separator}`: a value filled when the person states none, built from a record of a list whose identity is another input's value. Parts are request members, `{literal}` or `{field, optional?}`. The default is shown as a filled value the person can change and never counts as stated.
  - An identity source may carry `identity_part`: the value sent is part of a returned member. The URL form (`member`, `url_path_from`, `url_scheme`) takes the path from a URL; the path form (`member`, `path_from`) takes segments of a plain path. Either form may set `match_tail`: a stated value also matches a trailing run of whole segments.
  - Context bindings gain:
    - `binding_match` (`from_match`, with `when_absent` and `first_value?`): binds from the person's match;
    - `binding_condition` (`from_condition`): binds from the identity another condition of the same set resolved;
    - `suffix?` on `binding_from`.
  - A value condition may carry `lookup: {source}`.
  - Vocabulary `when_absent` gains `search-each`: the consumer reads the supplier input's list and reads the source once per record; exactly one fit across them is the value. With `first_value`, that value is read first and the rest only when nothing fits there.
  - Paging `token` may be a response header, `header:x-ms-continuation`, sent back in the `continuation` query as `onelake/72`'s paths list does, in the 38 value-source files that read it.
  - The rules text changes (`rules_sha256` updated) to describe all of the above. Plans computed before this change are refused as changed and must be planned again.
- **Value changes**:
  - Fabric 761 and 762 accept null `failureReason` on completed copy job runs. Failure objects still undergo field validation.
  - Fabric 16 now describes `ShareableCloud` as the supported cloud creation type. The service rejected `PersonalCloud` in a live create request.
  - Fabric 669 accepts a completed restore point creation result containing only the ID and description. The ID remains required. The event initiator can be null. Read the restore point by ID for the full properties.
  - Fabric 16 and 20 validate the two optional cloud usage flags according to the returned connection type, matching Fabric 19.
  - Fabric operations 16 and 20 now accept null `credentialDetails` in create and update responses, matching the shared connection schema. Request credential requirements are unchanged.
  - Fabric admin operations 745 and 746 now accept null `credentialDetails` when listing or retrieving connections. Credential objects still undergo field validation.
  - Fabric operations 15, 19, 745 and 746 now accept the optional Boolean `allowUsageInUserControlledCode` on `PersonalCloud` responses. Fabric returns this field even when false. Rejecting it caused the CLI to fail when listing connections.
  - Shortcut targets: the OneLake target path of fabric/378, 379 and 399 takes a stated `Files/` or `Tables/` location, or names a table (onelake/64) or a Files path (onelake/72) of the target item. The tables list's `schema_name` is bound from the person's match, else `search-each` with `first_value` `dbo` (ruling M-EXISTING-ONELAKE-TABLE-PATH and -BULK). The list filters of fabric/377 and 398 may name the target table in the same way (CR-SHORTCUT-TARGET-TABLE-PATH).
  - Shortcut destination folder: fabric/378 `body:path` and fabric/379 `createShortcutRequests[].path` default, when the target was resolved through the tables list, to `Tables/<defaultSchema>` from the lakehouses list (fabric/410), or `Tables` for a lakehouse without schemas (M-SHORTCUT-CREATION-FOLDER and -BULK). The cards of fabric/378 and 379 say that `shortcutConflictPolicy` defaults to `Abort`, which cancels the creation of an existing name.
  - Shortcut items: fabric/377, 378 and 379 exclude, from the destination item list, the item types refused in the shortcut live tests and `SQLEndpoint`. fabric/380 and 381 add `SQLEndpoint` to their exclusions. fabric/378, 379 and 399 accept as target only the types shortcuts can point to (`KQLDatabase`, `Lakehouse`, `MirroredAzureDatabricksCatalog`, `MirroredDatabase`, `SemanticModel`, `SQLDatabase`, `Warehouse`).
  - OneLake paths: the 31 OneLake operations on an existing path (C-ONELAKE-PATH), the load-table `relativePath` of fabric/424 and 426 (M-LOAD-TABLE-FILE-PATH), and the data-share paths of fabric/360 (M-DATA-SHARE-FILES-PATH) may name a file or folder of onelake/72 by its plain name. The table form of fabric/360 is still unshown.
  - Data access roles: fabric/355 and 356 `members.fabricItemMembers[].sourcePath` is the request's `workspaceId` and `itemId` joined by `/` (M-ROLE-ITEM-MEMBER-PATH). Their other OneLake paths, and fabric/610's, stay stated (M-EXISTING-ONELAKE-PATH, reason narrowed).
  - Direct Lake models: fabric/581 `creationPayload.oneLakeTables` may name tables of onelake/64, sent as their `storage_location` (M-SEMANTIC-MODEL-ONELAKE-TABLES).
  - Server notes: `microsoft/fabric-core` routes a name lookup to `operation_plan` only when it feeds a REST operation. `microsoft/onelake` routes named shortcuts, OneLake settings and data access roles there. `microsoft/data-agent` finds the agent's tool name from the `tool_not_found` refusal.

Also matched the server notes and the CLI's connection guidance to the current Spotultra MCP tools (6 files, 0 operations). `spotultra_call` now returns the upstream's own content blocks, and adds an upstream `structuredContent` as one more text block of its JSON, so five notes name the reply fields at the top level. The CLI's connection guidance no longer names the removed `spotultra_instructions`. The CLI needs its `release-corpus.json` pin moved to this commit before its next release.

- **Shape changes**: None.
- **Value changes**:
  - Server notes: `microsoft/data-agent` `DataAgent_{agent_name}` reads `deepLinkUrl`, `microsoft/learn` `microsoft_docs_search` and `microsoft_code_sample_search` read `results[]`, and `microsoft/ontology` `list_ontology_entities` and `list_ontology_rules` read `values[]`, each without the `structuredContent.` prefix. An MCP that still wraps replies in `{"kind":"tool_result", …, "result":{…}}` keeps those fields under `structuredContent`.
  - `cli/capabilities/sources/connect.yaml` `more`: a credential that is the user's own sign-in is set with power-bi/127 (Gateways_UpdateDatasource), found with `spotultra_search` (`"mode":"operations"`) or `operation_search`.

## 2026-12-12

Brought Fabric in line with `microsoft/fabric-rest-api-specs` `f9be01fe` (2026-12-08) and OneLake in line with the operations OneLake serves, as checked by live calls on 2026-12-12 and 2026-12-13. Added 72 operations (69 Fabric, 3 OneLake), retired 15 OneLake operations, deprecated 7 Fabric operations, and changed the contracts, cards or value sources of 138 others; 1,278 files, among them `index.json`, `routing-index.json`, 56 new enums and the value-source and job-tracking rulings. `index.json` `count` goes from 1224 to 1296. `update-operations` now routes Fabric operations that share a path by their fixed query values, and `upstream-refresh` reads Power BI Learn pages in Learn's current Markdown and reports reviewed exclusions apart from new operations.

- **Shape changes**:
  - `routing-index.json` has Fabric selector entries: the three Playbook section routes (`DELETE`, `GET` and `PUT` `/v1/workspaces/{workspaceId}/playbooks/{playbookId}/sections/{path}`) hold `selector_options` whose conditions are `equals` on `resource`. Until now only OneLake used the selector shape; Spotultra MCP reads selector entries on every plane.
  - Fabric contracts carry `fixed_value` on a query member fixed by the route (`resource` on fabric/888 and 917–927), as OneLake contracts already did.
  - `fabric/729`'s 200 response has an array root.
- **Value changes**:
  - Fabric, added: Playbook (fabric/853, 854, 866–868, 874, 886–889, 898–901) and its sections, groups and contexts (917–927); PostgreSQL Database (858, 875, 876, 890, 902–904); Share (859, 877–879, 905–912) and Share subscription (880, 881, 913), beta; ontology versions (852, 864, 865, 885, 896, 897), beta; environment custom live pool jobs and schedules (851, 860, 861, 884, 893, 894); SQL database compute settings (882, 914); SQL endpoint metadata sync (883, 915, 916); Lakehouse semantic views (863, 895), beta; MicrosoftIQ (891, 892); OneLake principal data access records (862).
  - Fabric, refreshed from upstream: 26 operations, among them Capacities, Connections, Catalog search, Eventstream topology, the graph refresh job, bulk export and Anomaly Detector. The Connection responses carry `gatewayId` on every connection and `allowConnectionUsageInGateway` and `allowUsageInUserControlledCode` on cloud connections (fabric/15, 16, 19, 20), and the Eventstream responses carry all 40 source, 6 destination, 2 stream and 8 operator types (fabric/290, 297, 301).
  - Fabric, deprecated: fabric/115–121, Anomaly Detection, deprecated in December 2026 and retired in January 2027, with no replacement.
  - Fabric, matched to live responses: fabric/729's result is an array of items; fabric/822 reads `migrationEndTime` and `ownerUserName`; fabric/479 and 488 type predictions as numbers; fabric/633 accepts `tables` (at most 25); fabric/264's long-running answer has no result; fabric/893's run is followed through fabric/368.
  - Fabric, job tracking: the environment beta publish (fabric/265) and scorecard creation (power-bi/217) are followed until their work finishes; fabric/32, 254, 264, 481 and power-bi/159, 220 are settled as complete or as reporting a resource's state.
  - Fabric, value sources: 31 rulings added for the new inputs, among them the Playbook group and context paths from fabric/922 and 923; fabric/925 `reference.identifiers.itemId` is stated by the person.
  - OneLake, retired: onelake/1, 4, 5, 7, 10, 16, 25, 26, 32, 34, 35, 36, 38, 39 and 40 (immutability policy and legal hold, blob tags, page blobs, snapshots, append blob seal, the workspace ACL and account information `HEAD`), which OneLake rejects although Azure Storage publishes them; 14 held-record rulings removed with them.
  - OneLake, added: onelake/83 Service_ListContainers and 84 Service_ListFileSystems, which list workspaces, and 85, the flat Container_ListBlobs, whose `prefix` begins with an item id; onelake/73 is selected when a `delimiter` is sent.
  - OneLake, changed: onelake/41 accepts the Hot, Cool and Cold tiers and answers 200; onelake/12, 18, 24, 69, 70, 72 and 73 state the behaviour observed live, and the cards of other OneLake operations name retired operations as retired.

Also added search labels to every Fabric, Power BI and OneLake operation (1,293 operations): each carries the labels its labellers gave in `dimensions/{nn}.json` (4,154 files) and the index search reads in `index-dimensions.json` (1,293 files). Resource synonyms are kept in `synonyms/{plane}/resources.json` (3 files), which the index includes. `check-corpus` allows the new files in an operation folder, and [docs/formats/search-labels.md](docs/formats/search-labels.md) describes them.

- **Shape changes**:
  - Operation folders hold a `dimensions/` folder and `index-dimensions.json`. Spotultra MCP reads `index-dimensions.json` for search, as configured in `packages/server-core/config/catalog/search.json`.
  - New root folder `synonyms/`, an input to the index, not installed by the MCP.
- **Value changes**: None to existing files.

## 2026-12-11

Added `in-kind-lists.json` at the corpus root: 2 groups with 3 reads that join a list on one plane to the list on another plane returning the same records, across 4 operations and 1 new file. Spotultra MCP already reads this optional file, but no corpus commit had one, so `spotultra_status` reported `in_kind: absent`; it now reports `available`. `docs/compatibility.md` now describes the file.

- **Shape changes**: None. The file follows the `kin` shapes the MCP already defines in `packages/server-core/config/sources/shape.json`.
- **Value changes**:
  - `capacities`: a read of power-bi/75 (Power BI Get Capacities) also reads fabric/1 (Fabric List Capacities) and merges by capacity `id`. It maps `displayName`, `sku` and `region`, and `state` only for `Active`. There is no join in the other direction, because Power BI also returns capacities where the user's access right is `None`.
  - `deployment-pipelines`: fabric/27 and power-bi/252 each read the other and merge by pipeline `id`, mapping `displayName` and `description`.
  - No join declares `writes`, so a write is withheld from any record found only through the other list.
  - Left out because Microsoft Learn does not state that the IDs match, and a false match would duplicate every record: gateway connections (power-bi/123 and fabric/15) and semantic models (power-bi/160 and fabric/580). Also left out: workspaces, gateways, reports, dashboards, dataflows, the admin lists and the role lists.

## 2026-12-10

Changed the CLI data for slicer selections, multi-select dropdowns and connection choice, for the SpotUltra CLI branch `slicer-and-connection-fixes`. The default report template's `dropdown` and `list` slicers became plain-click multi-select dropdowns, and `between` slicers hide the slider. A slicer default is written as the slicer's own selection filter. When several tenant connections reach a data source, the CLI now asks the user which to add, showing each connection's credential type. `connection probe` and `connection discover` refuse a WorkspaceIdentity connection in a workspace that has no workspace identity, and a new `connection remove` unrecords a connection. 13 CLI files changed, 0 operations.

- **Shape changes**:
  - Slicer modes: `dropdown`, `list` and `between` change from a Power BI mode name to a mapping of `mode` and `objects`, in `cli/settings/report-templates/spotultra-default/rules.yaml` and in both mode tables of `cli/settings/preview/visual-catalog.yaml`. Templates could already map a mode this way, as `tiles` did.
  - Slicer filter names: `cli/report/page.yaml` loses `ids.slicer_filter`, and `cli/report/visuals.yaml` loses `slicer.filter_name` and gains `filter_names.slicer` (`{prefix}_slicer`). `cli/formats/pbir.yaml` gains the property `filter`.
  - `cli/exchange/layout.yaml` gains:
    - `credential_types.workspace_identity`;
    - the members `credential_details`, `credential_type` and `workspace_identity`;
    - `credential` in `tenant_connections` and `catalog_report`;
    - `result.left_items`;
    - the action `remove`.
  - A CLI that reads the removed keys, or that has no `connection remove`, needs the CLI branch, which must ship with this before it reaches installed copies.
- **Value changes**:
  - Slicer modes: `list` writes the same multi-select Dropdown as `dropdown` instead of Basic (`singleSelect: false`), and `between` writes `slider.show: false`. The preview catalog's three `list` slicers expect `native_mode` Dropdown.
  - `cli/messages/core/report.yaml` gains two errors in its rules lists: `visuals.slicer_default`, for a default on a column or mode that cannot preselect values, and `visuals.slicer_default_sync`, for synced slicers that hold different defaults.
  - Choosing a connection:
    - `cli/catalog/next.yaml` `no_connection` no longer picks the ShareableCloud connection when several reach a source. It lists them with their name, connectivity and credential type and asks the user.
    - `cli/exchange/instructions.yaml` `bind_several_match` tells the CLI to ask the user which connection to bind.
  - Connection guidance and help: `cli/capabilities/sources/connect.yaml`, `cli/help/commands/connection.yaml` and `connections.yaml` describe the credential type, the WorkspaceIdentity refusal and `connection remove`. They also say that a failed probe or discover deletes its temporary model or says how to remove it.
  - `cli/messages/sources.yaml` `connection` gains the messages for these: `identity_missing`, `temporary_deleted`, `temporary_left` and `remove_unknown`, plus the `remove` results `removed_temporary`, `forgotten_temporary`, `pipeline_left`, `profile_left`, `shortcut_left`, `next_removed`, `removed_mapped`, `removed_unmapped`, `removed_folder` and `removed_no_folder`.

## 2026-12-08

Let a plan reuse records an earlier step already selected, and fixed inputs that stopped plans from running. Three new value-source forms carry this: a hand-over may return a member of every element of a returned array, an identity source may name the earlier lists that hold its records (`held_by`, 2,969 entries on 124 inputs), and an identity may be sent as several record members joined (`composed`). Live tests of every hold recorded which item types Microsoft refuses for an operation. 120 operations changed (57 Fabric, 63 OneLake), 1 retired; 149 files, among them `value-source-rules.json`, `index.json`, `fabric/826`'s contract and spec copy, the rulings and the generator.

- **Shape changes**:
  - A `handed_over_by` entry's `returns` may be `response:<array>[].<member>`: the member of each element of a top-level array of the producer's success response, for an input marked `many` only. `fabric/95`'s `response:tags[].id` is handed to `body:tags` of `fabric/152`, `352`, `382` and `634` (ruling `H-FABRIC-TAGS`). An MCP that does not know this form looks for a top-level member literally named `tags[].id`.
  - An identity source may carry `held_by`, a list of `{operation, records, identity, name?, context?, basis, reason}`: an earlier read with one list whose records are this identity's own, from which a plan that already selected records takes them instead of reading the source list again. Ruled per operation and input in the new rulings group `held_records`.
  - An identity source may carry `composed`, `{parts, separator}`: the value sent is the selected record's parts joined by the separator; matching and display still use `name` and `match_on`.
  - The rules text changes (`rules_sha256` updated): `hand_over` gains sentences on element returns and on `held_by`, `sets` says a `many` input may be handed over, and a sentence describes `composed`. Plans computed before this change are refused as changed and must be planned again.
  - The MCP support for all three forms is on Spotultra MCP's branch `worktree-mcp-work`; it must ship before this reaches installed copies.
- **Value changes**:
  - `held_by`: `fabric/352` `itemId` from `fabric/410` (lakehouses); then the typed item lists whose records match `fabric/343`'s, on the Fabric and OneLake item inputs sourced from `fabric/343` (rulings `HR-*`), and `fabric/762` from `fabric/761` (copy job instances). Holders Microsoft refused in live tests were removed again (see below); `fabric/705` holds nothing, since it is retired.
  - `records.excludes` by item type, citing Microsoft's live answers, on 30 new inputs: `fabric/826` (Dashboard, SQLEndpoint); the OneLake table operations `onelake/62` (Power BI items) and `63`, `64`, `65`, `66`, `81`, `82` (19 types); the OneLake file and lease operations `onelake/19`, `20`, `24`, `29`, `30`, `31`, `49`, `50`, `51`; the shortcut operations `fabric/380`, `381`; the external data share operations `fabric/361`, `362`, `364`; and the job operations `fabric/368`–`375`. The holders of excluded types were dropped from each `held_by`, and from `fabric/348`'s, whose existing exclusion of SQLEndpoint already left the SQL endpoints list empty.
  - `fabric/370`–`375` `jobType` is no longer a gap: `fixed_values` Pipeline, DefaultJob, Execute, Refresh, Publish, RefreshMaterializedLakeViews, TableMaintenance, RunNotebook and sparkjob, from Microsoft Learn (ruling `C-JOB-TYPE`).
  - `fabric/705` (Items_ListDatamarts) is retired, replaced by `fabric/657` (Items_ListWarehouses): Microsoft creates a warehouse instead of a datamart since 2025-06-01, and datamarts are unsupported since 2025-11-01.
  - `fabric/826` requires `body:items[].id` when `mode` is `Selective`: a `mode` discriminator in its spec copy and contract gives a root choice (basis `contract:discriminators`); the service refuses an empty selective export with 400 InvalidInput.
  - `onelake/29`, `30` and `31` `x-ms-lease-id` is produced by `onelake/27` (AcquireLease), its path inputs bound; `x-ms-proposed-lease-id` is a person input on its 10 operations (`onelake/27`, `29`, `52`–`57`, `60`, `61`), since the client chooses it.
  - `onelake/62` and `64` `catalog_name` is the id of the item selected for the path (`same_record`), per Microsoft's OneLake Delta API page; `onelake/63` and `66` `table` is `onelake/64`'s table composed as catalog, schema and table name joined by `.`, which the service requires.

## 2026-12-07

Reworded two sentences of the value-source rules so they no longer contradict what Spotultra MCP does when a person asks for it explicitly: a condition on a child list still never means the latest child record by itself, but the latest child record is selected when the person asks for it in a form of its own, and conditions on different members are alternatives only when the person states them as alternatives. `value-source-rules.json` (2 sentences in `sets`), its source and digest, and `docs/value-source-format.md` changed; 0 operations.

- **Shape changes**: The rules text changes (`rules_sha256` updated); its keys, list positions and entry counts are unchanged. Spotultra MCP digests the rules text into every plan's `plan_sha256`, so a plan computed before this change is refused as changed and must be planned again.
- **Value changes**: None.

## 2026-12-06

Stored built semantic models and reports, and the payloads the SpotUltra CLI hands Spotultra MCP, as a flat folder of short numbered files with a `parts.json` manifest, so they stay under Windows' 260-character path limit without an administrator-only setting. The manifest maps each stored file (`0001.json`, `0002.tmdl`, …) to its published Power BI path and records the item's type and name; build folders become `build/SemanticModel` and `build/Report` instead of `build/<Name>.SemanticModel` and `build/<Name>.Report`. The profiling payload folder and new raw catalog documents get short names for the same reason: the profiling request folder becomes `request-<first 12 hex of sha256(run_id)>` instead of repeating the connection GUID (about 66 characters down to 20), and new raw requirement and data-source documents are stored as `raw/<first 16 hex of sha256>.<ext>`, or the full sha256 if that short name is taken, with the full sha256 kept in `raw/manifest.json`; catalogs with full-hash names keep working. 6 CLI files changed (`cli/exchange/layout.yaml`, `cli/formats/pbir.yaml`, `cli/messages/core/core.yaml`, `cli/profiling-kit/route.yaml`, `cli/scaffold/catalog.md`, `cli/help/commands/requirement.yaml`), 0 operations.

- **Shape changes**: `cli/exchange/layout.yaml` gains `stored_item` (manifest `parts.json`; keys `type`, `name`, `parts`, `path`, `file`; 4-digit file numbers; a file-suffix pattern) and loses `item_folder` (`{name}.{type}`); `cli/formats/pbir.yaml` loses `files.report_suffix` (`.Report`). A CLI or MCP that still reads `<Name>.SemanticModel` / `<Name>.Report` folders does not read stored items, so the CLI and the MCP change that reads `parts.json` must ship with this before it reaches `main`.
- **Value changes**: `cli/profiling-kit/route.yaml` `payloads.request` changes from `profiling-request-{run_id}` to `request-{digest}`, with the new `payloads.request_digest_chars` 12; `cli/exchange/layout.yaml` gains `catalog_files.raw_hash_chars` 16; `cli/scaffold/catalog.md` describes `raw/<hash>.<ext>` and `<hash>.transcript.md` and says `manifest.json` names each file; `cli/help/commands/requirement.yaml` `--file` says the document is stored in `raw/` named by the start of its sha256. `cli/messages/core/core.yaml`: `pbip.not_item` now reads "expected a stored SemanticModel or Report", and `storage` gains `item_unreadable`, `item_path`, `item_duplicate`, `item_about` and `item_detail` (`not_object`, `about`, `parts`, `repeated`, `path`).

Gave the 12 operations whose cards already say they are deprecated a `deprecated` object on their `index.json` entry, so a consumer can learn from the index alone that Microsoft marks them deprecated, the date it gives and what replaces them: `fabric/251`, `253`, `255`, `256`, `263`, `265`, `268` and `269` (beta Environment operations whose descriptions in fabric-rest-api-specs say they will be deprecated on March 31, 2027) and `power-bi/97`, `98`, `168` and `169` (Get Gateway Datasources, Set All Dataset Connections and their In Group forms, deprecated with no date on their Learn pages). Each was read again on 2026-12-06 in fabric-rest-api-specs `e2ebfafd` and on Learn, which still publish all 12; `power-bi/98` and `169`, which Learn calls "deprecated and no longer supported", are therefore deprecated, not retired. `tools/update-operations` writes the object from a `deprecate` request and keeps it on refresh, and `tools/check-corpus` checks it (check `deprecation`). `index.json` and 12 `evidence.md` cards changed, 0 contracts.

- **Shape changes**: An `index.json` entry may carry `deprecated` (`{retires_on, evidence, replaced_by: [{operation, when?}] | no_replacement: {reason}}`), the closed shape of `retired` with `retires_on` (the date Microsoft gives, or `null`) in place of `removed_on`; an entry carries at most one of the two. The MCP reads only `retired` from an entry and checks no other key, so an MCP that does not know `deprecated` installs this and goes on offering the 12 operations as before (see [docs/compatibility.md](docs/compatibility.md)).
- **Value changes**: `deprecated` on 12 entries. The 8 Fabric ones have `retires_on` `2027-03-31` and are replaced by their released versions, `fabric/250`, `252`, `260`, `261`, `262`, `264`, `266` and `267`. The 4 Power BI ones have `retires_on` `null` and are replaced by `power-bi/101` (for 97), `174` (for 168), `100` or `99` (for 98) and `172` or `171` (for 169); the last two carry `when`: Update Parameters for SQL, Azure Synapse, OData or SharePoint data sources, Update Datasources for other data sources, as Learn says. The `## Deprecation` section of the 12 `evidence.md` cards records the re-reading; the `Deprecated:` paragraphs are unchanged.

Resolved the dataset of `power-bi/99` (Update Datasources), `100` (Update Parameters), `101` (Get Datasources) and `105` (Get Parameters) from the Fabric semantic models list of a workspace (`fabric/580`, its workspace from `fabric/106`) instead of the My workspace datasets list (`power-bi/90`), so datasets in other workspaces are offered too. Their Learn pages say the semantic model may be in My workspace or another workspace, and a live test on 2026-12-07, recorded in their `evidence.md`, found each semantic model id equal to its dataset id and all four operations accepting a model in another workspace by its ID alone. 1 `members` ruling added; 6 value-source files and 4 evidence cards changed, 0 contracts.

- **Shape changes**: None.
- **Value changes**: `path_parameters:datasetId` on `power-bi/99`, `100`, `101` and `105` takes its source from `fabric/580` (`/v1/workspaces/{workspaceId}/semanticModels`, named by `displayName`, continuation paging, handed over by `fabric/581` instead of `power-bi/91`), basis `ruling:M-PBI-DATASET-BY-ID-SEMANTIC-MODELS`. The child lists of `power-bi/101` and `105` move from the `power-bi/90` list to the `fabric/580` list. The list cannot tell a push dataset (no data sources or parameters) or a model the caller does not own (which the two updates require) from other models; the ruling's reason says so.

Brought operations in line with Microsoft's current reference. `fabric/546` (Items_GetOrgAppAudienceDefinition) changes execution identity from `delegated_only` to `either`: Microsoft's spec (fabric-rest-api-specs `e2ebfafd`, `orgAppAudience/swagger.json`, changed in `a5d166d1` on 2026-07-28) and its Learn page list service principals and managed identities as supported; its spec copy's identity row was updated and the operation derived again. The same correction applies to nine more org app operations, `fabric/541` (Items_ListOrgAppAudiences), `543` (Items_DeleteOrgAppAudience), `545` (Items_UpdateOrgAppAudience), `547` (Items_UpdateOrgAppAudienceDefinition), `550` (Items_DeleteOrgApp), `551` (Items_GetOrgApp), `552` (Items_UpdateOrgApp), `553` (Items_GetOrgAppDefinition) and `554` (Items_UpdateOrgAppDefinition): the same commit `a5d166d1` changed their identity rows in `orgAppAudience/swagger.json` and `orgApp/swagger.json`, and each Learn page lists service principals and managed identities as supported; their cards already said so. `fabric/546` and `fabric/553` (Items_GetOrgAppDefinition) `what-it-does.md` also say that when an item's sensitivity label applies encryption, the definition is returned only to a caller whose Microsoft Purview usage rights allow removing the label, as Microsoft added in fabric-rest-api-specs `a96c37a5` (2026-10-20); their spec copies carry the paragraph word for word and their `evidence.md` quotes it. `power-bi/99` (Update Datasources), `100` (Update Parameters), `101` (Get Datasources) and `105` (Get Parameters): their Learn pages (updated 2026-09-15) now say the semantic model may be in My workspace or another workspace where the caller holds the needed permissions, so their cards no longer limit them to the caller's own My workspace, and `power-bi/99`'s `disambiguation.md` no longer says 101 and 105 read only a My-workspace dataset. The `disambiguation.md` cards of `power-bi/171` (Update Datasources In Group), `172` (Update Parameters In Group), `174` (Get Datasources In Group) and `178` (Get Parameters In Group) no longer describe 99, 100, 101 and 105 as limited to My workspace or as unusable by a service principal profile: they now say those operations name the dataset by ID alone, that it may be in any workspace where the caller holds the needed permissions, and that their reference pages say nothing about service principal profiles; the four In Group `what-it-does.md` cards and `power-bi/174`'s `evidence.md` drop "My-workspace variant" in the same way. Those four `what-it-does.md` cards also no longer say their dataset is "not the caller's My workspace": Microsoft's reference describes `groupId` only as the workspace ID and does not say whether My workspace can be named. `fabric/542` and `fabric/547` `evidence.md` describe the `OrgAppAudienceV1` format value as past, since Microsoft removed it in fabric-rest-api-specs `ebb8a1d` (2026-07-14), and `fabric/547` now says `fabric/546`'s refused member was `query:format`. In the Storage spec copies, `csv` (Query Blob Contents input and output format types, `onelake/11`) and `permissions` (List Blobs `include`, `onelake/73`) gain `x-ms-enum.values` entries to match their `enum` lists, with `name` and `value` only, since Microsoft gives these values no description. 10 contracts, 10 execution identities, 4 spec copies, `index.json` (`last_updated` of the derived operations) and 32 cards changed.

- **Shape changes**: None.
- **Value changes**: `fabric/541`, `543`, `545`, `546`, `547`, `550`, `551`, `552`, `553` and `554` `execution_identity` `either` (identity totals: `either` 982, `delegated_only` 236, `application_only` 6).

Brought value lists and one response member in line with what Microsoft documents for them. 10 contracts, 6 spec copies, 8 value-source files (`onelake/81` and `82` only through the `onelake/64` list they read), 1 evidence card, `index.json` (`last_updated` of `fabric/523`, `546`, `549`, `553` and `554`), 2 enums opened, 3 enums added (397 to 399), 5 enums retired (128, 129, 289, 315, 318), 7 other `mapping.json` files and the enum register changed.

- **Shape changes**: None.
- **Value changes**: The org app definition `format` is a plain string in fabric-rest-api-specs, since commit `ebb8a1d` (2026-07-14) and so already at `3f8600f9` and `e2ebfafd`, and on Learn; the spec copies had kept the value list Microsoft published from 2026-06-09 to 2026-07-14: `fabric/546` and `553` `response:definition.format` lose enums 128 and 129, and `fabric/549` and `554` `body:definition.format` and `fabric/553` `query_parameters:format` lose the closed enum 289 (`OrgAppV1`), so the MCP no longer refuses other formats; their value-source records change from `fixed_values` to `option` (`N-B-FORMAT`, `N-Q-OPTIONS`). Enum 182 (`power-bi/156` `processType`, `default` and `processFull`) is now open: Learn documents a plain string, and the two values come from Microsoft's PowerBI-CSharp swagger. Enum 313 (`onelake/63` and `64` `data_source_format`) now holds only `DELTA` and is closed: Microsoft shows only `DELTA` and scopes the endpoint to Delta tables, and the other seven values (AVRO, CSV, ICEBERG, JSON, ORC, PARQUET, TEXT) came only from the Unity Catalog schema; the spec copies `table-delta-get-b146bac7d0e9.json` and `table-delta-get-e3025078b337.json` say the same. `table_type` on `onelake/63` and `64` loses enum 315: Microsoft shows only `null`; the list condition on `onelake/64` changes from `fixed_values` to `value`, and the list's `show` (on `onelake/64`, `81` and `82`) gains `table_type`. `fabric/826` `body:mode` moves from enum 66 to the new enum 397 (`All`, `Selective`), Microsoft's `BulkExportItemDefinitionsMode`; `fabric/309` keeps 66 with `FileLevelSelective`, and the retired `fabric/345` is unchanged. Query Blob Contents (`onelake/11`) takes the input formats `csv`, `delimited`, `json` and `parquet` (new enum 398) and the output formats `arrow`, `csv`, `delimited` and `json` (new enum 399), as Learn documents them, instead of one list for both (enum 318); its spec copy splits `QueryType` into input and output types. `fabric/523` `response:lifecycle.accessTimeTracking` is a boolean without enum 25, as fabric-rest-api-specs `e2ebfafd` and Learn give it. `power-bi/57` `response:artifactAccessEntities` lists the alias `ArtifactAccessEntities`, the spelling the service was seen to return, recorded in its `evidence.md`.

Added enum values Microsoft documents that the corpus lacked, through the spec copies: the Fabric item types `Playbook`, `MirroredOneLake`, `PostgreSQLDatabase` and `CustomStreamConnector` (enums 8 and 238, from fabric-rest-api-specs `e2ebfafd`), the catalog entry type `Object` (enum 30), the gateway credential type `KeyPair` (enums 171 and 240, from the Learn gateway pages), and the OneLake Query Blob Contents format `csv` (enum 318, since split into input and output enums 398 and 399) and List Blobs `include` value `permissions` (enum 325), from the Learn Storage pages, which the pinned Storage spec does not yet carry. 32 spec copies, 8 enums, the enum register and `index.json` (`last_updated` of the 102 derived operations) changed, 0 contracts.

- **Shape changes**: None.
- **Value changes**: enums 238, 240, 318 and 325 are closed, so the MCP now accepts these values in requests; 8, 30 and 171 are open. The `checkAccess` action that Learn lists for Path Get Properties is not added to enum 320: the corpus models it as its own operation, `onelake/45`.

Marked the workspace type `Group` as deprecated: Microsoft says this first version of shared workspace will be deprecated as all workspaces move to the latest version. 2 enums (207 and 234, used by `power-bi/28`, `29` and `30`) and the enum register changed.

- **Shape changes**: `enum.json` may carry `deprecated_values` (`[{value, reason, replacement?}]`), values moved out of `values` that stay valid. An MCP that does not know the key refuses or leaves out the value, so it must accept it before this reaches `main` (see [docs/compatibility.md](docs/compatibility.md)).
- **Value changes**: `Group` moves from `values` to `deprecated_values` in enums 207 and 234, with `Workspace` as its replacement; their register rows count 4 values instead of 5.

Marked every response field and request-body field Microsoft documents as deprecated, so an agent no longer treats it as ordinary data, such as the empty `users` of the reports, dashboards, datasets and dataflows that `power-bi/28` brings in with `$expand`, nor sends it without a warning. 161 response members in 56 operations (53 Power BI, 3 Fabric) and 18 request-body members in 6 operations (5 Power BI, 1 Fabric; `power-bi/30`, `99` and `171` have no deprecated response member): 59 operations, 59 contracts and 59 `what-it-does.md` cards changed.

- **Shape changes**: A response member or a request member may carry `deprecated` (`{reason, replacements?}`): `reason` is a sentence of at most 200 characters, and `replacements` lists up to 4 operations to use instead as `{plane, spotultra_id}` (on a request member, the operation that makes the change instead, only where Microsoft names one). A request member may carry it at any depth, but not on a `discriminated_scalar` or `dynamic_scalar` member. An MCP whose contract grammar lacks it fails all 59 operations with `operation_contract_invalid`, and one that accepts it only on response members fails the 6 with request markers, so it must accept it before this reaches `main` (see [docs/compatibility.md](docs/compatibility.md)).
- **Value changes**: `deprecated` is added to: the embedded `users` of reports, dashboards, datasets and dataflows (replacements `power-bi/53`, `20`, `27` or `24`, Get Report, Dashboard, Dataset or Dataflow Users As Admin, and `power-bi/61`, Post Workspace Info), including those of the scan result `power-bi/63`, whose reason notes that Microsoft's example returns them filled; the workspace's own `users` on `power-bi/28` and `29` (`power-bi/39` and `61`; Microsoft's examples return it filled); the `subscriptions` of reports and dashboards (`power-bi/52`, the only call Microsoft names, also for dashboards); the subscribers (`users`) of email subscriptions (`power-bi/52` and `18`; on `power-bi/18` and `52` themselves no replacement, since they still return it filled, and on `power-bi/58` it is empty); the `name` and `connectionString` of data sources on `power-bi/22`, `26`, `63`, `101`, `154`, `174`, `211` and `283` (no replacement named); and the dictionary form of `sparkProperties` on `fabric/253`, `268` and `269` (the released `fabric/252`, `266` and `267`). In request bodies, `deprecated` is added to: the `users` and `subscriptions` that the body of `power-bi/30` (Update Group As Admin) shares with the admin reads, 9 members (`users`, `reports[].users`, `reports[].subscriptions`, `reports[].subscriptions[].users`, `dashboards[].users`, `dashboards[].subscriptions`, `dashboards[].subscriptions[].users`, `datasets[].users`, `dataflows[].users`), whose reason adds that Microsoft says only the name, description, `defaultDatasetStorageFormat` and Log Analytics workspace can be updated (no replacement: Microsoft names only reads); the `name` and `connectionString` of data sources, 8 members, in `datasources[]` on `power-bi/91` and `161` and in `updateDetails[].datasourceSelector` on `power-bi/99` and `171`, whose reason adds that Microsoft's examples select the data source by `datasourceType` and `connectionDetails` (no replacement named); and the dictionary form of `sparkProperties` on `fabric/269` (`fabric/267`, which takes a list of key-value pairs). Operations: `fabric/253`, `268`, `269`; `power-bi/17`, `18`, `21`, `22`, `25`, `26`, `28`, `29`, `30`, `31`, `32`, `34`, `36`, `42`, `51`, `52`, `58`, `63`, `67`, `68`, `71`, `72`, `82`, `83`, `85`, `90`, `91`, `93`, `99`, `101`, `140`, `141`, `143`, `149`, `154`, `160`, `161`, `164`, `171`, `174`, `194`, `195`, `197`, `198`, `201`, `202`, `210`, `211`, `248`, `249`, `251`, `273`, `275`, `276`, `282`, `283`. Each operation's `what-it-does.md` summary gains a sentence listing its deprecated fields in the response and in the request body, with the replacements.

Named a goal value's notes by their text (`power-bi/235`, list `notes[]`), so a person choosing a note to update or delete sees what it says instead of a bare id. 1 `list_names` ruling added, the name moved from 2 per-input rulings to it, and 4 value-source files changed, 0 contracts.

- **Shape changes**: None.
- **Value changes**: The `L-PBI-235-NOTES` ruling names the notes list by `body`, which the spec describes as "The note text" (`content` is the note in a special format, returned as encoded JSON). The text is neither unique nor unchanging, so `id` stays the key. The list's `name` changes from null to `body`, its `match_on` from none to `body`, and its `show` from `id` to `body`, `id`. Its consumers (`power-bi/236` `body:notes[].id`, `power-bi/238` and `power-bi/239` `noteId`) take that name and `match_on` and keep identity `id`. `C-GOAL-VALUE-NOTES` and `M-PBI-236-NOTES` no longer state `name: null`.

Fixed `$expand=notes` on reading one goal value (`power-bi/235`, GoalValues GetByID). Power BI returns a goal value's `notes` only when `$expand=notes` is sent, and the corpus left `$expand` to the caller as an optional choice, so every read of the notes list came back empty without a warning: a read of the notes, the note lookups of `power-bi/238` (delete a note) and `power-bi/239` (update a note), the `body:notes[].id` input of `power-bi/236`, and the notes handed over from `power-bi/235` to `power-bi/236`. Live, the same goal value read 0 notes without it and 2 notes with it. 1 operation: its contract, value source, value directory and three cards, and 1 spec copy changed.

- **Shape changes**: None.
- **Value changes**: `power-bi/235` `query_parameters:$expand` gains `fixed_value` `notes` (spec copy `scorecards-goals/actions/goal-values.json`, `x-spotultra-fixed-value`), so its value-source record changes from kind `option` (`N-Q-OPTIONS`) to `fixed_values` (`rule:fixed-value`) and its value-directory record is removed, as for every member with a fixed value. The list goal-values read (`power-bi/232`) keeps `$expand` as an option, since its records are goal values, not notes.

Gave back to 27 lists the members they were shown by before their records were named. Stating a name for a list whose records have no name member of their own (by a `list_names` ruling or by its consumers) had cut its `show` to that name alone, so a person or agent choosing a record no longer saw what tells records apart: a Livy session's state, submitter and item, a role assignment's role and principal type, a tenant setting's group and whether it is enabled. Such a list is now shown by its name first and then the members it was shown by before; a list whose records carry a name member of their own (`displayName` or `name`) is still shown by its name alone. 27 value-source files, `value-source-rules.json` and the derivation changed, 0 contracts.

- **Shape changes**: None. The rules text says that a name stated for a list whose records have no name member comes first in `show` and the other members follow it (`rules_sha256` updated).
- **Value changes**: `show` of `fabric/4`, `fabric/17`, `fabric/21`, `fabric/35`, `fabric/42`, `fabric/51`, `fabric/79`, `fabric/98`, `fabric/316`, `fabric/421`, `fabric/482`, `fabric/516`, `fabric/575`, `fabric/595`, `fabric/611`, `fabric/687`, `fabric/693`, `fabric/747`, `power-bi/18`, `power-bi/19`, `power-bi/52`, `power-bi/69`, `power-bi/86`, `power-bi/97`, `power-bi/123`, `power-bi/145` and `power-bi/168` holds again every member it held before the 2026-12-05 change, with the list's name moved first. No other list's `show` changes. `name`, `key` and `match_on` are unchanged everywhere.

Corrected the type of a dataflow parameter's override value when a dataflow is run (`fabric/223`, Run On Demand Execute). Microsoft's spec types it as an object, but its own example sends `25` and `"start"`, and every parameter type that Discover Dataflow Parameters (`fabric/225`) describes takes a scalar: text, a number, a boolean, or a date, time or duration written as text. Live, an object value made the job fail ("Parameter … contains invalid type"), and the scalar values `"west"` and `25` completed. 1 operation, 1 contract and 1 spec copy changed.

- **Shape changes**: `dynamic_scalar` (any scalar value), until now allowed only as an array's `items`, may also be the type of a member of an array element's object. `fabric/223` `executionData.parameters[].value` is the only such member. An MCP that refuses it fails `fabric/223` with `operation_contract_invalid`, so it must accept it before this reaches `main` (see [docs/compatibility.md](docs/compatibility.md)).
- **Value changes**: `fabric/223` `executionData.parameters[].value` changes from `object` to `dynamic_scalar`; the spec copy `dataflows/actions/dataflow-jobs.json` marks `dataflow.ItemJobParameter.value` with `x-spotultra-dynamic-scalar`, so a refresh keeps it.

## 2026-12-05

Stated on every list how its records are identified and named, once, instead of only in the identity sources of the operations that take one of its records: the members that together identify a record (its key, or null where no key is established), its name and how a person names one record; every identity source on a list now carries the list's own `name` and `match_on`. 95 `list_names` rulings, 2 corrected condition rulings, and the names of 12 per-input rulings moved to their lists; 272 value-source files and `value-source-rules.json` changed (231 files carry the 236 lists, 41 more only consume one), 0 contracts.

- **Shape changes**: every `lists` entry gains three required keys after its existing ones: `key` (an ordered list of one or more members that together identify a record, present on every record, unique within one read and never changed in place by any operation; or null when no such key is established, so a consumer must not address, deduplicate or merge the records by a key), `name` (the member a record is named by, or null) and `match_on` (the members one record can be named by). An MCP whose value-source shape lacks them treats all 231 list-bearing files as degraded (see [docs/compatibility.md](docs/compatibility.md)); it must accept them before this reaches `main`. The rules text (`value-source-rules.json`, `rules_sha256`) says what a list's key, name and match_on are, that a null key is never replaced by a consumer's own, and that identity sources repeat the list's name and match_on.
- **Value changes**: A key is decided only where it is shown to be present on every record, unique within one read and never changed in place, whether by an operation, by a rewrite of an item's definition or content, or by a rename outside the corpus (Azure Databricks, Microsoft Entra); what a list's consumers take never decides it. Of the 236 lists, 141 are keyed by the record's own `id`; 34 have a single-member key by ruling, 19 of them `id` and 15 another member (`settingName` of the tenant-setting lists `fabric/4` and `fabric/98`, `type` of `fabric/17`, `itemId` of `fabric/42`, `versionName` of `fabric/482`, `objectId` of the dataflow lists `power-bi/21`, `power-bi/32` and `power-bi/149`, `artifactId` of `power-bi/38` and the five `power-bi/262` lists, `name` of `power-bi/73`); 3 have a key of two members (`[datasetObjectId, dataflowObjectId]` on the dataset-to-dataflow links `power-bi/35` and `power-bi/162`, `[path, name]` on the shortcuts `fabric/377`); and 58 have no key, each ruling saying what the record is, why no key is proven and the read that would settle it: Git status changes, environment libraries, item connections, Livy sessions, pool activations, restorable deleted databases, data access roles (`fabric/354`), lakehouse tables, Delta schemas and tables and Iceberg tables, push model tables, mirrored Databricks tables (`fabric/781`), Databricks catalogs and schemas (`fabric/155`, `fabric/156`), KQL table shortcuts (`fabric/398`), Airflow job files (`fabric/144`), Data Agent topic files (`fabric/767`, `fabric/771`), dataflow and semantic model parameters (`fabric/225`, `power-bi/105`, `power-bi/178`), report pages (`power-bi/214`, `power-bi/286`), upstream dataflow links (`power-bi/33`, `power-bi/158`), capacity workloads (`power-bi/77`), goal values (`power-bi/232`), pipeline stages (`power-bi/261`), data sources of models, dataflows and paginated reports, refresh histories, domain role assignments (`fabric/51`), and the access lists of capacities, workspaces, items, apps, pipelines, models and gateway data sources. Consumers keep the identity their input takes. The names of `fabric/4`, `fabric/17`, `fabric/42`, `fabric/98`, `fabric/482` and the five `power-bi/262` lists, stated so far only in per-input rulings, are now `list_names` rulings, with the same values. A list's name no longer depends on the input that takes it: the report page lists `power-bi/214` and `power-bi/286` are named by `displayName`, so the page inputs of `power-bi/215` and `power-bi/287` change `name` from `name` to `displayName` and list the same `match_on` members with `displayName` first. Lists named by ruling: Data Agent few-shot examples (`fabric/687`, `fabric/693`) by `question`, so their four consumers gain that name; email subscriptions (`power-bi/18`, `power-bi/52`) and dashboard tiles (`power-bi/19`, `power-bi/69`, `power-bi/86`, `power-bi/145`) by `title`; bound gateway data sources (`power-bi/97`, `power-bi/168`) by `datasourceName`; domain role assignments (`fabric/51`) by `principal.displayName`; and Livy sessions (`fabric/595`) by `livyName`. 50 identity sources on 17 lists change `name` or `match_on`, among them every consumer of `power-bi/123` (gateway datasources, now `datasourceName`), `fabric/144` (`filePath`), the role-assignment lists `fabric/21`, `fabric/35`, `fabric/79`, `fabric/575` and `fabric/747` (`principal.displayName`, still matched on `principal.userDetails.userPrincipalName` as well, because the object holding a list's own name is not a related object), the Livy session lists `fabric/421`, `fabric/516` and `fabric/611` (`livyName`), and `power-bi/69`, `power-bi/86` and `power-bi/145` (`title`). Named by `livyName`, the Livy session lists no longer match on the submitter's or consumer's `displayName` and `userDetails.userPrincipalName`, which name related principals: 6 identity sources lose those 4 members. 32 lists change `show`: a list with a name is shown by it alone, among them `fabric/51`, `fabric/595`, `fabric/687`, `fabric/693`, `power-bi/18`, `power-bi/19`, `power-bi/52`, `power-bi/97` and `power-bi/168`, and the tenant-setting lists `fabric/4` and `fabric/98` are shown by `title`, `fabric/17` by `type`, `fabric/42` by `itemDisplayName`, `fabric/316` by `itemMetadata.displayName` and `fabric/482` by `versionName`, where each had been shown by its id, allowed-value and text members; the datasource lists `power-bi/22`, `power-bi/26`, `power-bi/101`, `power-bi/154` and `power-bi/174` are ruled to have no name and are shown by their stated members instead of `name`. The condition rulings `CR-ARRAY-UPSTREAM-DATAFLOW-ADMIN` and `CR-ARRAY-UPSTREAM-DATAFLOW-ADMIN-GROUP` named `id` on the admin dataflows list (`power-bi/21`), whose records carry only `objectId`; the `upstreamDataflows[].targetDataflowId` condition of `power-bi/25` and `power-bi/34` now names `objectId`.

## 2026-12-03

Pointed every tag-name lookup at the admin tags list (`fabric/93`, `/v1/admin/tags`) instead of the core tags list (`fabric/94`, `/v1/tags`): the core list needs the delegated scope `Tag.Read.All`, which the Power BI Service API does not publish in Microsoft Entra, so no app can be granted it and every lookup through it was refused with 403 `InsufficientScopes`. The admin list works for a Fabric administrator. 2 rulings and 65 value-source files changed: 64 operations now resolve tags through `fabric/93`, and `fabric/94` is no longer a source.

- **Shape changes**: None.
- **Value changes**: `R-FABRIC-TAGS` and `R-FABRIC-TAG-ELEMENT` name `/v1/admin/tags`. The `body:tags` input of `fabric/152`, `fabric/352`, `fabric/382` and `fabric/634` (apply and unapply tags on a workspace or item), and the `tags[].id` condition of 60 workspace and item lists, now name `fabric/93` with scope `tenant` instead of `fabric/94` with scope `caller`. `fabric/94` drops its `lists` entry, since nothing resolves through it.

Made the default report template lay pages out by region instead of fixed slots, so a report's optional `banner:` (such as a data as-of label) shows in the footer when the report sets one and no footer is drawn when it does not; fixed-slot pages never placed the banner. 1 CLI resource file changed, 0 operations.

- **Shape changes**: None.
- **Value changes**: `cli/settings/report-templates/spotultra-default/layout.yaml` drops its `slots:` list, and `regions.body.per_row` goes from 3 to 2 so the visuals stay two to a row as in the slotted layout. Positions now come from the regions, so pages can shift slightly from the slotted design.

Told the agent to steer Windows users away from OneDrive when it asks where a requirement's projects are developed, because OneDrive sync makes ships fail partway through; 1 CLI resource file changed, 0 operations.

- **Shape changes**: None.
- **Value changes**: `cli/catalog/next.yaml` `no_project` adds, after the question that asks for the catalog or a folder, that on Windows the agent recommends the catalog or a folder outside OneDrive (paths under `OneDrive\`, which often include Documents and Desktop), since OneDrive syncs the `build/` folder while SpotUltra swaps it, marks folders read-only and leaves placeholders.

## 2026-12-02

Added the Windows file-name rules the CLI uses to refuse a catalog, project or template name that Windows would reserve or alter, so that every supported Python version refuses the same names; 1 CLI resource file changed, 0 operations.

- **Shape changes**: CLI resources only. `cli/exchange/layout.yaml` gains a `windows_names` block: `devices` (the reserved device names `CON`, `PRN`, `AUX`, `NUL`, `CONIN$`, `CONOUT$`, `COM1` to `COM9`, `LPT1` to `LPT9` and their superscript ¹²³ forms), `forbidden` (the characters Windows does not allow in a file name), `control_below` (control characters below this code are not allowed) and `trailing` (the characters Windows strips from the end of a name). A CLI release that reads them fails without them.
- **Value changes**: None.

Corrected the CLI `init --name` help text, which said the name falls back to the folder name even with `--requirement` and with `--in-catalog`; 1 CLI resource file changed, 0 operations.

- **Shape changes**: None.
- **Value changes**: `cli/help/commands/init.yaml` `arguments.--name` says that with `--requirement` the default is the requirement's name and `init` refuses when the requirement has none, and that without `--requirement` it is the `--directory` folder's name, or the project's GUID with `--in-catalog`.

Added the CLI's limits for waiting out a Windows sharing conflict, when one process reads or replaces a catalog file that another is replacing or reading; 1 CLI resource file changed, 0 operations.

- **Shape changes**: CLI resources only. `cli/exchange/layout.yaml` `core_limits` gains `sharing_attempts` and `sharing_delay`. A CLI release that reads them fails without them.
- **Value changes**: None.

Moved the CLI `doctor` command's check names, result keys and connection-probe values into CLI data, and changed the not-set-up refusal and the CLI settings messages; 3 CLI resource files changed, 0 operations.

- **Shape changes**: CLI resources only. `cli/exchange/layout.yaml` gains a `doctor_report` block (result keys, `check_names`, and `probe` with `run_id`, `step` and `hold_seconds`). `cli/messages/cli.yaml` `config` gains `override_unusable` and `link_target_missing`, and `not_mapping` no longer takes `{section}`.
- **Value changes**: `cli/exchange/instructions.yaml` `refusals.not_set_up` names `spotultra catalog init --data-root <folder>` and `spotultra doctor` instead of `spotultra_status` and the `setup/cli` section.

Removed two CLI layout keys that the CLI no longer reads, because it now reads and writes every text file as UTF-8 through one helper; 1 CLI resource file changed, 0 operations.

- **Shape changes**: CLI resources only. `cli/exchange/layout.yaml` drops `run_log.file_mode` and `storage_files.encoding`. A CLI release older than the one that stops reading them fails without them.
- **Value changes**: None.

Removed the citation of upstream-refresh pass records from 25 evidence cards (21 Fabric and 4 Power BI `evidence.md` files); 0 contracts, indexes or enums changed. Pass records, baselines, findings reports and update requests are records of individual maintenance runs and are now kept outside the repository: `tools/upstream-refresh` and `tools/update-operations` write them outside it and refuse paths inside it. Also added the CLI resources for two setup commands in 10 files under `cli/`: help, messages and a setup capability entry for `spotultra doctor`, and help and messages for `spotultra catalog init --data-root`; 0 API operations changed.

- **Shape changes**: CLI resources only. `cli/help/commands/doctor.yaml` and `cli/capabilities/setup/check.yaml` are new; `cli/messages/setup.yaml` gains a `doctor` section and `catalog` keys for the data root; `cli/messages/cli.yaml` gains `config.unreadable` and `config.not_mapping`; `cli/exchange/layout.yaml` gains `catalog_report.data_root`, `data_root_metavar` and `settings`; `cli/exchange/instructions.yaml` gains the `data_root` option. No corpus operation shape changed.
- **Value changes**: The `catalog` help, the setup category and its `create` entry describe recording the data folder with `catalog init --data-root`, and the setup category lists the new `check` entry. Each card keeps its Microsoft source evidence for the retirement or deprecation and no longer names `tools/upstream-refresh/passes/<date>/decisions.json`.

## 2026-12-01

Corrected 2 OneLake Delta metadata operations (`onelake/63` and `onelake/64`) in 8 published corpus files. The updater now preserves the existing authored response-member representation, with regression coverage; the scoped upstream review and baseline are recorded under `tools/upstream-refresh/`. A repository `PRIVACY.md` describing data handling and AI providers was also added.

- **Shape changes**: None. The existing string field and value-condition shapes are retained.
- **Value changes**: `columns[].type_name` preserves the returned OneLake type string, including lowercase and parameterized forms, instead of referring to the incompatible closed symbolic enum 312. List-table type-name conditions now compare returned text. Enum 312 is retained with no usage; the data-source-format and nullable table-type enums, routes, request selectors and identities are unchanged. Evidence records the authoritative Microsoft sample and source provenance uses that Microsoft documentation revision.

## 2026-11-30 (Apache 2.0 license)

Changed the license for SpotUltra-authored material to Apache 2.0 in 2 repository files (`LICENSE` and `NOTICE`), with the explicit copyright owner and year in the license file. Third-party terms and attribution notices are retained. 0 API operations and 0 CLI resource files changed.

- **Shape changes**: None.
- **Value changes**: None.

## 2026-11-29 (CLI local connection recovery)

Updated 2 CLI resource files for permanent local-connection diagnostics and recovery instructions. 0 API operations changed.

- **Shape changes**: Added `client.connect_timeout_seconds` to the CLI exchange settings, used only for the connection handshake.
- **Value changes**: Distinguish shell/network permission denial, refused listeners, handshake timeouts, rejected endpoint authentication and missing live records. Recovery is client-neutral, keeps credentials private and adds no startup probes.

## 2026-11-29 (optional CLI discovery metadata)

Added the CLI discovery descriptor and command help, and documented the descriptor in the CLI resource README. 3 CLI resource files; 0 API operations changed.

- **Shape changes**: Added schema 1 `cli/mcp-discovery.json` with the package identity and a bounded one-line capability summary. CLI builds add the distribution version to the installed descriptor.
- **Value changes**: The summary covers requirements/catalogs, source profiling, model and report development, report-template design and model operations. Detailed CLI guidance remains in the capability tree.

## 2026-11-29 (interactive report capabilities)

Updated 7 CLI resource files to install visual-authoring definitions in `catalog/capabilities/interactive-reports/visual-authoring/`. 0 API operations changed.

- **Shape changes**: Added `catalog_files.capabilities` to group catalog capabilities by artifact type.
- **Value changes**: Initialization migrates the legacy `_settings/visual-authoring/` directory and refuses conflicting locations; catalog instructions describe the new capability directory.

## 2026-11-29 (interactive report template location)

Updated 9 CLI resource files for report templates stored in `spotultra-data/_templates/interactive-reports/`, beside the catalog. 0 API operations changed.

- **Shape changes**: Added `catalog_files.templates` for the data folder's template directory.
- **Value changes**: CLI instructions and catalog scaffolding describe the relocated templates; initialization refuses conflicting old and new template stores.

## 2026-11-29 (SpotUltra CLI assets)

Added 272 CLI resource files under `cli/` for the SpotUltra Python package build. 0 API operations changed.

- **Shape changes**: Added the `cli/` directory for the package build.
- **Value changes**: None. The files were carried over from the CLI repo.

## 2026-11-29 (public reference specification labels)

Updated 288 source specification titles, 206 descriptions and the template used for new specifications. Updated two repository documents and made two enum tests use the maintained enum configuration. 0 operations changed.

- **Shape changes**: None.
- **Value changes**: Source specification headers use public API family and operation group names.

## 2026-11-27 (request contracts keep the members the source requires, where it requires them)

A composed request could omit members the source schema requires, or use a subtype the property excludes, and still receive a digest. The contract generator lost requirements in three ways: a property that names one concrete subtype (for example `ItemReferenceById`) admitted every sibling subtype and required none of its members; a member required inside an optional object, or inside an object in an array element, was required nowhere; and a branch required every member under a required object, its optional members too. The generator now keeps each requirement at its object, array element and branch, `tools/update-operations regenerate` applied it with the tool's merge, and hand-made contracts the merge kept as they were were corrected by hand. This needs a Spotultra MCP build that accepts a required wrapper on a scalar member and member groups (first supported in commit `300b357`); on the MCP before it, 76 of the changed operations fail to load, so publish this only after that build is released. 103 operations changed: 103 contracts, 5 spec copies, 4 value directories, 10 derived value sources, 1 new enum (396), 6 other enum mappings and the register, 3 cards and 2 rulings. 1,224 operations, 1,211 live.

- **Shape changes**:
  - `required_wrappers` may name a member of any type, not only an object or array: the member must be sent whenever the object that holds it is present (`parent_present`), checked in each array element on its own.
  - A request body may carry `member_groups`, `[{members, choose}]` with `choose` `exactly_one`: a request sends exactly one of those sibling members. Spotultra MCP from `300b357` refuses a request with none or with more than one before issuing a digest, naming the group's members, and lists the groups in `operation_form`.
- **Value changes**:
  - Concrete subtypes (`fabric/515`, `568`, `610`, `616`, `700`, `709`, `710`, `230`): a reference typed `ItemReferenceById` admits only `ById`. Its `referenceType` takes enum 303 (`ById`) instead of 250 (`ById`, `ByVariable`); its `ById` branch requires `itemId` and `workspaceId`; the `ByVariable` branch and the `variableReference` members are removed (`fabric/515`, `568`, `610`, `616`, and their value directories). `fabric/610`'s contract changes too (its unreachable `ByVariable` branches and `variableReference` members are removed and the tag takes enum 303), and it answers every request as before, its tag still derived. `fabric/32`, whose property names the polymorphic `DeploymentPlanReference`, keeps both subtypes.
  - Required wrappers: 82 operations gain `parent_present` wrappers for members required inside an optional object or an array element (237 new), for example `fabric/9` `autoScale.minNodeCount`, `fabric/379` `createShortcutRequests[].target.oneLake.itemId`, `definition.parts` (45 operations) and `sensitivityLabelSettings.labelId` (50). Five hand-made element wrappers change from `always` to `parent_present` (`fabric/379`, `power-bi/99`, `171`, `205`, `278`): both require the member in every element present, and `always` also refused an empty array.
  - Branches: `fabric/16` no longer requires `credentialDetails.singleSignOnType`, `connectionEncryption` and `skipTestConnection` in its four `connectivityType` branches, which the source leaves optional.
  - Hand-made contracts corrected by hand: `fabric/230` gains its three wrappers (the contract had none, so the merge added none); `fabric/379` requires `transform.type` in each element with a `transform`; `fabric/525` gains the generated discriminators `destination.type` and `destination.lakehouse.referenceType`, which its hand-made contract had left out, so a destination needs its type and the selected reference its members. No wrapper is written on `identityBlob.value` (`power-bi/4`, `144`, `148`, `173`, `199`, `207`, `208`, `280`), a credential input on which Spotultra MCP accepts no control: the four token and export spec copies (`semantic-models/actions/dataset-tokens.json`, `dashboards/actions/dashboard-tokens.json`, `reports/actions/report-tokens.json`, `reports/actions/report-export.json`) now mark `IdentityBlob.value` with `x-spotultra-credential-input` and `x-spotultra-sensitivity`, the part every one of the 8 contracts already declared by hand, so the generator writes neither the credential nor a wrapper, and those 8 contracts are unchanged.
  - Responses of 15 operations (`fabric/290`, `297`, `301`, `421`–`423`, `514`, `516`–`518`, `595`, `596`, `611`–`613`) follow the same rules: a concrete `ItemReferenceById` drops `variableReference`, `fabric/514` takes enum 396 (`ById`, open), and a branch no longer lists optional members of a required object as always present.
  - `tools/rulings/value-source-rulings.json`: `CR-TEXT-ITEM-VARIABLE-REFERENCE` and `CR-TEXT-CREATOR-VARIABLE-REFERENCE` are removed: the response members they excluded are gone.
  - Value sources (derived): the choices of `fabric/16`, `230`, `515`, `525`, `568`, `610`, `616`, `700`, `709` and `710` follow their contracts.
  - Cards: `fabric/568` `what-it-does.md` says the semantic model is referenced by ID; `power-bi/44` `what-it-does.md` corrects its front-matter plane line (`PowerBI plane`).
  - `fabric/568` (`Items_CreateReport`): its spec copy states, and the contract's `member_groups` now enforces, that a request sends exactly one of `definition` and `creationPayload`. The spec copy carries the rule as `x-spotultra-member-groups`, which the generator maps into the body, so a regeneration keeps it. `evidence.md` quotes the rule and the error codes `MutuallyExclusiveProperties` and `MissingRequiredProperty`; Microsoft's reference page states the same. No other operation gains a group.
  - Not changed: `power-bi/111` and `184` keep `notifyOption` optional, a reviewed exception in `tools/rulings/source-requirement-exceptions.json`. Requirements the contract format cannot state are listed there too, each with its reason: the 10 `identityBlob.value` credential inputs, `fabric/20` `credentialDetails.credentials.values` and `encryptedCredentials` (required in one `connectivityType` branch, not in the others that share the object), and `fabric/69` `virtualNetworkAzureResource` (an object both subtypes require, stated in the contract by a hand-made `always` wrapper). An object only a branch requires is otherwise enforced through the required members that branch lists.
  - Tools: `tools/check-corpus` has a check `source-requirements` that compares every request body's source requirements, and its member groups, with the published contract and with a fresh generation, and reports a requirement the format cannot state unless an exception gives its reason; and a check `contract-controls` that refuses a required wrapper, discriminator or member group Spotultra MCP cannot load (an unresolved path, a control on a credential input, a malformed group).

## 2026-11-27 (job-tracking checks bindings and state sets, and rulings state Microsoft's pages in their own words)

`job-tracking check` now refuses a Fabric job read whose binding comes from nothing the producer has or sits where the `Location` puts another input, even when the contract and its spec copy agree; a state set that repeats a value, names no success, counts a pending or failure word the other way, or leaves a value of its member's enum unclassified; and a `complete` exception on an answer that is not terminal. `Retry-After` and `x-ms-operation-id` count as signals. Three rulings cited Microsoft Learn reference pages with quotations; they now state the facts in their own words, and `card-sources check` fails a ruling that quotes such a page. 0 operations; 1 rulings file and the tools, their tests, CONTRIBUTING.md and the card-sources README changed. 1,224 operations, 1,211 live.

- **Shape changes**:
  - `tools/rulings/job-tracking-rulings.json`: a rule may carry `undecided`, the values of its state member that decide nothing; it does not reach the annotation or the contract.
- **Value changes**:
  - Rulings: `undecided` on `JT-EXPORT-GROUP` and `JT-EXPORT-MYORG` (`Undefined`), `JT-REFRESH-GROUP` and `JT-REFRESH` (`Disabled`, `Unknown`) and `JT-MPE-READINESS` (`Deleting`); the evidence of `JT-PATH-RENAME`, `JT-MPE-READINESS` and `JT-BLOB-COPY` reworded without quotation, and the unsourced last sentence of `JT-BLOB-COPY` removed.

## 2026-11-27 (E's review: evidence, signals and a request that re-applies cleanly)

`job-tracking check` now counts `Activating`, `Deactivating`, `Cancelling`, `Deprovisioning` and `Deleting` as states that can say work remains, which brings in `fabric/481` (left unresolved under `review`) and `fabric/485` (`resource`), and lists every answer under a `review` exception as `unresolved`. Three rule evidences now cite the Microsoft pages that carry what they say, and two evidence cards no longer carry a process note. The `onelake/44` request states its routing conditions and names a base commit on the branch, so applying it again writes nothing; a derive request may state an `absent` or `present` condition. 2 operations ruled, 3 cards and 1 rulings file changed. 1,224 operations, 1,211 live.

- **Shape changes**:
  - `tools/update-operations` requests: a routing condition whose `operator` is `absent` or `present` has no `value`.
- **Value changes**:
  - Rulings: `JX-ML-VERSION-SCALE` (`fabric/485`, `resource`) added; `fabric/481` joins `JX-STATE-UNREVIEWED`; the evidence of `JT-PATH-RENAME`, `JT-MPE-READINESS` and `JT-BLOB-COPY` corrected.
  - Cards (3): `what-it-does.md` of `fabric/429` names `Updating` beside `Provisioning`; `evidence.md` of `onelake/18` and `44`.
  - The changelog entry for the completion checks counts 10 spec copies and names the `initial` of the imports' `202` and the two exception groups it replaced.

## 2026-11-27 (the cards of the reads that follow E's jobs say so)

The cards say what the completion checks changed: the imports `power-bi/195` and `249` follow a `200` that still says `Publishing` as they follow a `202`, and a `200` that says `Succeeded` or `Failed` is the outcome; `fabric/431` is the read that follows a new managed private endpoint; `onelake/44` is the read that follows a pending copy by its copy id. The docs describe where a lifecycle comes from and which lifecycle changes the MCP must read first. 4 operations, 4 cards and 2 docs changed. 1,224 operations, 1,211 live.

- **Shape changes**: None.
- **Value changes**:
  - Cards (4): `what-it-does.md` of `power-bi/195`, `249`, `fabric/431` and `onelake/44`.

## 2026-11-27 (the value-source layer no longer describes job states)

No value source has carried a `state` since every followed job moved to its contract's lifecycle, so the value-source rules, the shape and the derivation no longer describe one, and the empty `handle_states` group is gone from the rulings. No operation's value source changed. `JT-REFRESH-GROUP` now quotes its spec's link text as written. 0 operations; `value-source-rules.json`, 2 rulings files, the derivation, its manifest, its test fixture and 2 docs changed. 1,224 operations, 1,211 live.

- **Shape changes**:
  - `value-source-rules.json`: `kinds.runtime`, `context` and `hand_over` no longer describe `source.state`, `state.context` or `state.result`; a producer with no declared way to follow its call has a completion that cannot be determined.
  - The value-source shape no longer has `state` on a runtime source or a `handed_over_by` entry, nor the `state` and `state_result` types; `value-source-rulings.json` has no `handle_states` group.
- **Value changes**: None.

## 2026-11-27 (the job-tracking check closes four gaps)

`job-tracking check` now also refuses what it let through: a state value that no enum and no evidence supports, a possible job handle given only by a `Location`, a spec copy whose new success answer has not reached its contract, a hand-written tracking lifecycle with no reviewed source, and an answer under an exception that gains a handle or a signal. Two operations change because of it: the scan `power-bi/61` no longer counts `Running` as pending, since neither the corpus nor Microsoft names that state (an unnamed state ends a wait as an invalid answer with its resume token), and `fabric/815`, the one Fabric job read without one, gains its reviewed `x-spotultra-reconciliation-reads`. The tool is split into modules with its words and messages in its configuration. 2 operations, 1 contract, 1 card, 2 spec copies, 1 rulings file and the tool, its tests, CONTRIBUTING.md and README.md changed. 1,224 operations, 1,211 live.

- **Shape changes**:
  - `tools/rulings/job-tracking-rulings.json`: an exception names the answers it settles, `answers[{operation, status, signals}]`, in place of `operations`; `signals` lists what the answer carried when it was reviewed (`response:<member>`, `response_header:<name>`).
- **Value changes**:
  - `JT-SCAN`: `pending_values` is `["NotStarted"]`; the spec copy's `x-spotultra-tracking` and the contract's `202` lifecycle of `power-bi/61` follow, and its `what-it-does.md` says so.
  - `fabric/815` spec copy: its `202` carries `x-spotultra-reconciliation-reads` naming `fabric/762`, as its contract already reads it. The contract is unchanged.
  - The 11 exceptions settle the same 43 answers as before.

## 2026-11-27 (a success answer that says work remains is not complete)

Four operations no longer read as finished when their answer says they are not, and every success answer of a write that can say so now needs a reviewed rule or exception. `onelake/18` follows a pending copy through `onelake/44` by its copy id; `onelake/42` and `onelake/57` name the next request when a continuation token comes back; `fabric/429` follows the new endpoint through `fabric/431` until it is provisioned; `power-bi/195` and `249` follow a `200` as they do a `202`. 4 rules added and 2 extended, 8 exception groups added covering 37 operations, of which 9 are listed as unresolved (`review`). This needs a Spotultra MCP build that reads the shapes below; publish it only after that build is released. 7 operations, 7 contracts, 6 cards, 10 spec copies and the tool, rulings, docs and tests changed. 1,224 operations, 1,211 live. Request: `tools/update-operations/requests/2026-11-27-path-properties-copy-headers.json`.

- **Shape changes**:
  - `accepted_with_reconciliation_read` may stand on any success status;
  - `completion.path` may name a response header (`response_header:<name>`);
  - a `read` may carry `initial` and `match{from, to}`, and the read it names may be a HEAD;
  - a `terminal` lifecycle may carry `continuation{header, to}`;
  - a spec copy's `x-spotultra-tracking` is keyed by status.
- **Value changes**:
  - Contracts: `fabric/429` `201`, `onelake/18` `202` and the `200` of `power-bi/195` and `249` are `accepted_with_reconciliation_read`, and the `202` of `power-bi/195` and `249` gains `initial` (`response:importState`); `onelake/42` `200` and `202` and `onelake/57` `201` carry `continuation`; `onelake/44` declares `x-ms-copy-id` and `x-ms-copy-status` on its `200`.
  - Cards (6): `what-it-does.md` of `onelake/18`, `42`, `57` and `fabric/429`; `evidence.md` of `onelake/18` and `44`.
  - Rulings: the exception groups `JX-BLOB-COMPLETE` and `JX-BLOB-START-COPY` are replaced: `onelake/18` and `42` are followed by rules, `onelake/17` is under `JX-COPY-SYNCHRONOUS`, `onelake/28` under `JX-LEASE-TIME`, and `onelake/26` and `41` under `JX-STORAGE-PENDING-UNPROVEN`.
  - Unresolved, kept terminal under a `review` exception: `fabric/32`, `254`, `264`, `265`, `power-bi/159`, `217`, `220` (a state in a `200` whose read has not been reviewed) and `onelake/26`, `41` (pending states Azure Storage documents and OneLake does not).

## 2026-11-27 (accepted jobs are followed wherever a read reports the same job)

Every `202` whose job a later read reports by that job's own identifier now declares how it is followed, from one reviewed source. 9 initiating operations and 4 status reads changed, and 6 operations stay `accepted_untrackable` as reviewed exceptions:
- the initiating operations: the two report exports, the scan, the two deploys, the two enhanced refreshes and the two imports;
- the status reads, whose own `202` is pending;
- the exceptions: the push-dataset creates, the capacity assignments and the goal refreshes.
`tools/job-tracking` writes each lifecycle into the spec copy as `x-spotultra-tracking`, from `tools/rulings/job-tracking-rulings.json`, and the contract generator turns it into the `202` lifecycle; `update.mjs regenerate` applied it. The four remaining `handle_states` rulings moved there, so the planner and the executor read the same definition. `job-tracking check` runs in CI. This needs a Spotultra MCP build that reads the shapes below; publish it only after that build is released. 13 operations, 12 contracts, 5 derived value sources, 5 spec copies, 2 rulings files and 6 docs and tool files changed. 1,224 operations, 1,211 live.

- **Shape changes**:
  - a reconciliation binding's `from` may be `response_header:<name>`;
  - a `target` may carry `origin` `contracted`: the `Location` only states the read's path, its scope and identifier must agree with the bindings, and the read is sent to its contracted host;
  - `completion` `pending_values` and `failed_values` may be empty;
  - a status read's variant whose lifecycle reads that same operation is a pending answer.
- **Value changes**:
  - Contracts (regenerated): the `202` of `power-bi/61`, `111`, `184`, `195`, `249`, `257`, `258` and `280` is `accepted_with_reconciliation_read`; the `202` of `power-bi/113`, `186`, `212` and `284` follows itself.
    - `111` and `184` take `refreshId` from `x-ms-request-id`, which must agree with the `Location`, so a refresh whose payload is only `notifyOption` stays untrackable.
    - `61` and `280` name their result reads `63` and `285`.
    - `power-bi/207` was already declared.
  - Enum mappings 161, 166 and 205: usage reordered by the tool.
  - Cards (13): `what-it-does.md` of `power-bi/61`, `111`, `113`, `184`, `186`, `195`, `212`, `249`, `257`, `258`, `280` and `284` says which read follows the job, which identifier it takes, what its states mean and where the result is read; `evidence.md` of `power-bi/212` no longer calls its `202` terminal.
  - `tools/rulings/value-source-rulings.json`: `HS-EXPORT-MYORG`, `HS-SCAN`, `HS-PBI-DEPLOY` and `HS-PBI-DEPLOY-ALL` are removed; `tools/rulings/job-tracking-rulings.json` holds 9 rules and 5 exceptions (`resource`, `history`, `complete`, `review`; `onelake/18` is left for review).
  - Derived value sources of `power-bi/63`, `64`, `260`, `284` and `285`: `state` removed, the only difference in a before/after dump.
  - Tools and docs: the contract generator, `tools/job-tracking`, `.github/workflows/check.yml`, CONTRIBUTING.md, README.md, `docs/formats/operation-contract.md`, `docs/value-source-format.md`.

## 2026-11-27 (listing the tables of a schema-enabled lakehouse)

The cards of `fabric/425` (`Tables_ListTables`) and `fabric/426` (`Tables_LoadTable`) say they serve only a lakehouse without schemas: a schema-enabled lakehouse refuses both with HTTP 400 `UnsupportedOperationForSchemasEnabledLakehouse`, as Microsoft documents. The cards of `onelake/64` (`OneLakeDelta_ListTables`) and `onelake/62` (`OneLakeDelta_ListSchemas`) give the route for such a lakehouse: the tables of a named schema with `onelake/64`, and every table by listing the schemas with `onelake/62` and then each schema's tables with `onelake/64`. Before, `fabric/425` was recommended for any table inventory. Each of the two Fabric summaries gains one sentence stating the restriction, because without it the summary misleads; no search term or capability changed. 4 operations and 19 cards changed; no contract, value directory or value source changed. 1,224 operations, 1,211 live.

- **Shape changes**: None.
- **Value changes**:
  - `fabric/425` (5 cards):
    - the `## What it does` summary says it lists the tables of a lakehouse without schemas and that a lakehouse with schemas refuses it; `## Limitations` and `when-to-use.md` give the error code and the OneLake route;
    - `disambiguation.md` gains `onelake/64` and `onelake/62`;
    - use case 1 no longer calls it the only way to list a lakehouse's tables;
    - `evidence.md` quotes the pinned `lakehouse-schemas.md` on the OneLake table APIs, restates the current Learn note on the restriction, and records the observed 400 under `## Service behaviour`.
  - `fabric/426` (4 cards): the summary and `## Limitations` state the same restriction, `when-to-use.md` and `disambiguation.md` point to `fabric/424` for a schema-enabled lakehouse, and `evidence.md` restates the Learn note.
  - `onelake/62` and `onelake/64` (5 cards each):
    - `when-to-use.md` gains the cases for a schema-enabled lakehouse;
    - `disambiguation.md` gains `fabric/425` and each other;
    - a use case for the route;
    - `evidence.md` cites the same sources, and for `onelake/64` the fixed `dbo` schema of an item without schemas;
    - `## Limitations` says the answer's `next_page_token` cannot be passed back, since Microsoft documents no request parameter for it, and for `onelake/64` names the fixed `dbo` schema.

## 2026-11-27 (the paginated report format Fabric refuses is recorded as data)

The value source of `fabric/679` (`Items_UpdatePaginatedReportDefinition`) records that Fabric refuses `definition.format` `PaginatedReportDefinition` on this operation, with the HTTP status, the error code and what to send instead, so the MCP refuses that value at compose before anything is sent. It comes from a new rulings group, `service_refusals`, and `tools/check-corpus` gains the check `service-refusals`. 1 operation and 1 value-source file changed; no contract, enum, value directory or card changed, and `fabric/677` and enum 309 keep the value as published.

- **Shape changes**:
  - `operation-contract-value-source.json` may carry `service_refusals`, a list of `{member, values, http_status, error_code, correction, evidence}` ([docs/value-source-format.md](docs/value-source-format.md), "Values the service refuses"). An MCP whose `config/sources/shape.json` does not record the key reads a file that carries it as not matching the shape, so that operation cannot be planned.
- **Value changes**:
  - `fabric/679` (1 file): `service_refusals` holds `body:definition.format` value `PaginatedReportDefinition`, HTTP 400 `InvalidDefinitionFormat`, correction "Send definition.parts and leave definition.format out.", from ruling `SR-PAGINATED-REPORT-FORMAT`.

## 2026-11-27 (a workspace report export is followed to its file)

`power-bi/207` (`Reports_ExportToFileInGroup`) declares how its accepted export is followed: its `202` is read through `power-bi/212` with `exportId` taken from the answer's `id`. `NotStarted` and `Running` are pending, `Succeeded` names `power-bi/213` with the same identifiers to fetch the file, and `Failed` is a failure. Before, the export and a `Running` status answer were both `accepted_untrackable`. This needs a Spotultra MCP build that reads the two new contract shapes below; publish it only after that build is released. 3 operations, 2 contracts, 2 derived value sources, 1 ruling, 4 cards and 2 docs changed. 1,224 operations, 1,211 live.

- **Shape changes**:
  - a reconciliation `read` without `target` may bind from the accepted response body (`response:<member>` as a binding's `from`);
  - such a `read` may carry `result` (`plane`, `spotultra_id`, `bindings`), the read that fetches the outcome after success.
- **Value changes**:
  - `power-bi/207` contract: the `202` lifecycle is `accepted_with_reconciliation_read`, reading `power-bi/212`, with `result` `power-bi/213`.
  - `power-bi/212` contract: the `202` lifecycle is `terminal`, because that answer carries the job's state in `status`, as the `200` does.
  - `tools/rulings/value-source-rulings.json`: `HS-EXPORT-GROUP` is removed, because the contract now declares how the export is followed; the derivation refuses a job-state ruling beside such a lifecycle.
  - `power-bi/212` and `power-bi/213` value sources (derived): `path_parameters:exportId` no longer carries `state`; nothing else in the derived layer changed.
  - Cards:
    - `power-bi/207` `what-it-does.md` names the follow through `power-bi/212` and the file from `power-bi/213`, and `evidence.md` gains `## Service behaviour`;
    - `power-bi/212` `what-it-does.md` and `evidence.md` say that a `202` with `Running` means the job is still running.
  - Docs: `docs/formats/operation-contract.md` describes both shapes and the current lifecycle counts; `docs/value-source-format.md` takes its `state.result` example from `power-bi/280`.

## 2026-11-27 (a paginated report's data sources are read with power-bi/211, not fabric/353)

A question about the data sources or connections of a paginated report that names it as an item (item type `PaginatedReport`) now finds `power-bi/211` (`Reports_GetDatasourcesInGroup`) first in operation search, and the cards of `fabric/353` (`Items_ListItemConnections`) no longer offer it for every item type. Fabric answered `fabric/353` with HTTP 400 `OperationNotSupportedForItem` for a paginated report; neither its spec copy nor Microsoft's reference page says which item types it serves. 2 operations and 8 cards changed; no contract, enum, value directory, value source or search term changed. 1,224 operations, 1,211 live.

- **Shape changes**: None.
- **Value changes**:
  - `power-bi/211` (4 cards):
    - the `## What it does` summary search reads says a paginated report is also an item of type `PaginatedReport` and that this operation returns such an item's data sources and connections;
    - `## Limitations`, `when-to-use.md` and `disambiguation.md` name `fabric/353` as refused for this item type, with the workspace ID as `groupId` and the report ID as `reportId`;
    - `evidence.md` gains `## Service behaviour`, which says this operation itself was not called in the session that saw the refusal.
  - `fabric/353` (4 cards):
    - the `## What it does` summary says Fabric refuses the operation for some types of item, and `## Limitations` names the paginated report and `power-bi/211`;
    - `when-to-use.md` and `disambiguation.md` send a paginated report's data sources to `power-bi/211` and keep the operation for other item types;
    - `evidence.md` gains `## Service behaviour`: the one refusal observed, and that no other item type was tried.

## 2026-11-26 (updating a paginated report's definition without its format)

The cards of `fabric/679` (`Items_UpdatePaginatedReportDefinition`) tell a caller to send `definition.parts` and leave the optional `definition.format` out for a standard RDL update. Fabric refused the published schema's only value, `PaginatedReportDefinition`, on two reports with HTTP 400 `InvalidDefinitionFormat`. With only that member left out, the same requests were refused for their RDL instead. An update with the member omitted has not been seen to succeed: no RDL known to be valid was sent. The contract, enum 309 and the value source still carry the value as published, and `fabric/677` is unchanged. 1 operation and 3 cards changed; no contract, enum, value directory or value source changed. 1,224 operations, 1,211 live.

- **Shape changes**: None.
- **Value changes**:
  - `fabric/679` (3 cards):
    - the `## What it does` summary search shows and `## Limitations` say to leave `definition.format` out, and why;
    - both use cases send the parts without a format;
    - `evidence.md` gains `## Service behaviour`, keeping the published value apart from what Fabric answered.

## 2026-11-26 (an operation state's error may be null)

`fabric/91` (`LongRunningOperations_GetOperationState`) accepts `error` `null` in its 200 answer, which Fabric sends for an operation that succeeded. The contract refused that answer as `response_contract_violation`, so a caller could not read a successful operation's state. 1 operation, 1 contract, 1 card and 1 spec copy changed. 1,224 operations, 1,211 live. Request: `tools/update-operations/requests/2026-11-26-operation-state-null-error.json`.

- **Shape changes**: None.
- **Value changes**:
  - Spec copy `tools/sources/authoring/operations/actions/operation.json`: `platform.OperationState.properties.error` is `nullable`, which Microsoft's spec does not state; the observed answer is the evidence.
  - `fabric/91`, regenerated by `tools/update-operations` (`derive`): the 200 variant gains `nullable_containers` `["error"]`.
  - `fabric/91` `evidence.md` gains `## Service behaviour`: the success answer with `error` `null`, and the failed answers' `error` objects.

## 2026-11-26 (the caller-identity setting of an OAuth2 connection)

`fabric/16` (`Connections_CreateConnection`) and `fabric/20` (`Connections_UpdateConnection`) take the boolean `credentialDetails.credentials.useCallerIdentity`, required when `credentialType` is `OAuth2`. Fabric refuses a new OAuth2 connection without it, and before this change the member could not be given at all. Microsoft's spec lists the credential type but defines no credentials for it. The location and casing were confirmed against the service in a development tenant. 2 operations, 2 contracts, 2 value directories, 2 value-source files, 2 cards and 1 spec copy changed. 1,224 operations, 1,211 live. Request: `tools/update-operations/requests/2026-11-26-connection-oauth2-caller-identity.json`.

- **Shape changes**: None.
- **Value changes**:
  - Spec copy `tools/sources/authoring/connections/actions/connections.json`: new `connections.OAuth2Credentials` (`x-ms-discriminator-value` `OAuth2`) with the required boolean `useCallerIdentity`.
  - `fabric/16` and `fabric/20`, regenerated by `tools/update-operations` (`derive`):
    - contract: body member `credentialDetails.credentials.useCallerIdentity` (`boolean`), and the `credentialDetails.credentials.credentialType` discriminator's `OAuth2` branch, which had no members, now lists and requires it;
    - value directory: a record for the member;
    - value source: the member, `fixed_values` `false` and `true`, and the `OAuth2` branch of the credential-type choice requires it.
  - `evidence.md` of both gains `## Service behaviour`: the service's refusal without the member, its acceptance at this place and casing on create and update, that the connection's answer does not show it, and what was not tried.

## 2026-11-22 (the caller-identity setting on a file source)

`power-bi/127` records one more observation of the caller-identity setting. An Import model reading a CSV file in a lakehouse's Files through `AzureStorage.DataLake` (data source type `AzureDataLakeStorage`) refreshed on demand, as the signed-in user. It also records what was not tried. 1 operation and 1 card changed. 1,224 operations, 1,211 live.

- **Shape changes**: None.
- **Value changes**:
  - `power-bi/127` `evidence.md` `## Service behaviour`:
    - the observation, with what was not tried: a scheduled refresh, a refresh by another user, and other file or storage sources;
    - a read of the data source does not show `useCallerAADIdentity`, so the refresh is the proof.

## 2026-11-22 (a choice says where it applies)

A value-source choice made from a discriminator that is confined to a branch of an enclosing one now carries that confinement as `scope`. A client reading the form therefore no longer sees, for example, the credential-type choice of `fabric/16` as applying to an on-premises gateway connection. 19 choices on 18 operations, 18 value-source files and `value-source-rules.json` changed. 1,224 operations, 1,211 live. `docs/value-source-format.md` describes the key and gains `## Open questions`.

- **Shape changes**:
  - A choice gains an optional `scope` `{member, values}`: the choice applies only where the selector of an enclosing choice (`member`, listed earlier; inside an array, the one in the same element) has one of `values`. The rules text has a new digest. An MCP whose value-source shape does not know `scope` cannot load these 18 files, so the MCP that reads it is installed first.
- **Value changes**:
  - Scoped choices:
    - `fabric/16` and `20` (`credentialDetails.credentials` by `connectivityType`).
    - 11 schedule operations (`configuration.occurrence` by `configuration.type` Monthly).
    - `fabric/515` and `616`.
    - `fabric/805`, `840` and `841` (inside `policyRules[].conditions[]`).
  - The derivation checks that a choice's `scope` matches its contract discriminator's, and that the enclosing choice and its values exist.
  - Recorded as open questions, not changed:
    - The secret-or-reference credential branches require neither member: the spec says "Use key or keyReference. You can't use both at the same time.", not that one is required.
    - Enum values with no contract branch become empty branches (16 values, 12 choices, 9 operations).

## 2026-11-22 (a data access role is updated with its own ETag)

`fabric/355`, the create-or-update of one OneLake data access role, now takes its `If-Match` from the role itself. It reads `fabric/358`, which says when the role does not exist yet, so a create is sent without one. `fabric/354` reads the per-role concurrency member under the name the service writes. 3 operations, 3 contracts and 3 cards changed. 1,224 operations, 1,211 live. `docs/formats/operation-contract.md` says that an absent `root` means the source declares no body, not that the service sends none.

- **Shape changes**:
  - A response variant may be `{status: 404, lifecycle: {kind: "absent", error_codes: [...]}}` on a GET: the answer that means the resource does not exist, matched by its status and a listed code among those the error body carries. An MCP whose contract grammar does not know it refuses `fabric/358`. spotultra-mcp reads it from `9d3e0da` (decision 0031).
- **Value changes**:
  - `fabric/355` `concurrency.read`: `fabric/358`, binding `path:workspaceId`, `path:itemId` and `body:name` to `path:roleName`, with the `ETag` header. It was `fabric/354` with the list's `Etag`, which the service refuses for one role (412 `RoleEtagPreconditionFailed`).
  - `fabric/358`: a `404` `absent` variant with `error_codes` `RoleNotFound` (documented) and `OneSecurityRoleNotFound` (observed, not documented). Never `EntityNotFound`, which the service also gives for a missing item.
  - `fabric/354` `value[].eTag`: `aliases` `["etag"]`, the name the service writes.
  - `evidence.md` of all three gains `## Service behaviour` with the observations.

## 2026-11-22 (contracts keep what a nested branch declares, and Fabric response headers)

The contract generator kept only the members of a discriminator's subtypes. It dropped a discriminator nested in another's branch, with that branch's members and the enums of every branch member, and it dropped the response headers Fabric declares. The generator now keeps them, and `tools/update-operations regenerate` applied the change to the published contracts with the tool's own merge, so hand-made details are kept (0 conflicts). 475 operations, all Fabric, changed: 316 by discriminators and enums, 230 by headers, 71 by both. Files changed: 475 contracts, 16 value directories, 182 value sources, 10 `what-it-does.md` front matter lines, 20 new enums (376–395), 9 enum mappings and the enum register. 1,224 operations, 1,211 live.

- **Shape changes**:
  - A body or response discriminator may carry `scope` `{path, values}`: it applies only where the enclosing discriminator at `path`, listed earlier, has one of `values`. An MCP whose contract grammar does not know `scope` refuses these contracts. spotultra-mcp reads it from `31ef574` (decision 0028).
- **Value changes**:
  - Nested discriminators (58, each scoped):
    - `fabric/16` and `fabric/20`: `credentialDetails.credentials.credentialType` within the cloud and virtual-network `connectivityType` branches, with the members of the Basic, Key, KeyPair, ServicePrincipal, SharedAccessSignature and Windows credentials (22 members).
    - 17 schedule operations: `configuration.occurrence.occurrenceType` within `configuration.type` Monthly (`dayOfMonth`; `weekIndex` and `weekday`).
    - Also eventstream serialization, item references and policy-rule predicates.
  - Secret members: `password`, `key`, `servicePrincipalSecret`, `token`, `privateKey` and `passphrase` of `fabric/16` and `fabric/20` carry `sensitivity` `{kind: credential, when: always}`, marked in the spec copy with `x-spotultra-sensitivity`. A consumer never takes them as plain values. A connection that needs a secret names it through the Key Vault `*Reference` members, which stay plain. They have no `credential_input`, because spotultra-mcp's credential binding needs a member required in every branch and a stated byte limit, and Microsoft states none.
  - Branch members keep the enums the spec declares, for example `weekIndex` and `weekday`. A member whose enum differs between branches gets none: `fabric/14` `value[].type` (`common.ItemType` in one branch, `catalog.WorkspaceCatalogEntryType` in another).
  - Fabric response variants declare the response headers the spec declares: `etag`/`ETag` (15 responses), `location` (19), and on long-running answers `location`, `x-ms-operation-id` and `retry-after`.
  - Not changed: `fabric/523` and `fabric/525` keep their hand-made omissions. OAuth2 has no credentials branch, because Microsoft publishes none.
  - Rulings `M-FABRIC-16-SP-CLIENT-ID` and `M-FABRIC-20-SP-CLIENT-ID`: `servicePrincipalClientId` is the person's choice.
  - The 10 cards correct old front-matter drift (`Fabric plane`; `fabric/680` `?beta=true`).

## 2026-11-19 (a paginated export's filled identity names the user)

A paginated report export whose identity carries the signed-in user's Azure SQL token needs `username` in that identity: Microsoft refuses the identity blob without one. `power-bi/207` and `280` declare it in `sql_token.present`, and their instructions and cards say which identity needs `username` and which must leave it out. 2 operations, 2 contracts, 2 value directories and 4 cards changed. 1,224 operations, 1,211 live.

- **Shape changes**:

- `credential_input.sql_token` gains `present`: members of the same object or array element that must be given beside the filled token. An MCP whose contract grammar does not know it refuses the two contracts, so the MCP that reads it is installed first.

- **Value changes**:

- `power-bi/207` and `power-bi/280` `paginatedReportConfiguration.identities[].identityBlob.value`: `sql_token.present` `["username"]`. The value-directory instruction of `paginatedReportConfiguration.identities`, `what-it-does.md` and `evidence.md` say the identity gives the signed-in user's sign-in name as `username`, and that the Power BI report identity leaves it out.

## 2026-11-19 (the fields that take an Azure SQL token declare it)

The eleven request fields Microsoft documents as taking an Azure SQL access token declare it in `credential_input.sql_token`, so a consumer can fill in the signed-in user's token when the request is sent and the client never handles it. `power-bi/207` and `280` now mark `identityBlob.value` as credential material, which the spec copy does not. 9 operations, 9 contracts, 9 value directories and 18 cards changed. 1,224 operations, 1,211 live. `docs/formats/operation-contract.md` and `docs/compatibility.md` describe the new keys.

- **Shape changes**:

- `credential_input` gains `sql_token` (`encoding` `token` or `json_text` with a `template` holding `{sql_token}` once; `sets`; `absent`), and `mode` gains `sql_token` for a member that takes only the filled token: an optional member, possibly inside an array's elements. An MCP whose contract grammar does not know these keys refuses the nine contracts, so the MCP that reads them is installed first.

- **Value changes**:

- `power-bi/127` `credentialDetails.credentials` (`opaque_binding`, unchanged) adds `sql_token` with the `credentialData`/`accessToken` template and `sets` `credentialType` `OAuth2`, `useEndUserOAuth2Credentials` `true`, `useCallerAADIdentity` `false`: the fill turns single sign-on on with the user's own token as the stored credential, so a stored token never serves other viewers.
- `power-bi/4` (`identities[].identityBlob.value`, `datasourceIdentities[].identityBlob`) and `power-bi/144`, `148`, `173`, `199`, `208` (`identities[].identityBlob.value`): `credential_input` `mode` `sql_token`, `encoding` `token`.
- `power-bi/207` and `power-bi/280`: `identityBlob.value` in both identity lists gains `sensitivity` and `credential_input` `mode` `sql_token`; in `powerBIReportConfiguration.identities` it declares `absent: ["username"]`.
- Each of the nine: the value-directory instruction of the input that holds the field says how to ask for the fill and that a token is never given; `evidence.md` gains `## SQL token fill` with the service's behaviour on Fabric SQL sources; `what-it-does.md` gains one sentence.

## 2026-11-19 (the caller-identity setting turns single sign-on off)

`power-bi/127` says that the caller-identity setting needs `useEndUserOAuth2Credentials` `false` in the same request, since a data source with single sign-on on otherwise keeps it, and that `{"credentialData":[]}` does not go with `useCallerAADIdentity` `true`. 1 operation, 1 value directory and 4 cards changed. 1,224 operations, 1,211 live.

- **Shape changes**: None. The value-source layer has no way to state that one input's value requires another's, so the pairing is stated in the value directory and the cards.
- **Value changes**:
  - `power-bi/127` (`Gateways_UpdateDatasource`): the value-directory instructions of `credentialDetails.credentials`, `credentialDetails.useCallerAADIdentity` and `credentialDetails.useEndUserOAuth2Credentials` name the four values the caller-identity setting sends together and which `credentials` value goes with which setting; `what-it-does.md`, `when-to-use.md` and `use-cases.md` add `useEndUserOAuth2Credentials` `false`; `evidence.md` `## Service behaviour` states what the service does when the flag is left out and how it refuses `{"credentialData":[]}` beside `useCallerAADIdentity` `true`.

## 2026-11-19 (a stored token's effect on a paginated report is stated as not consistent)

`power-bi/127` no longer says that a token stored on the data source keeps a paginated report from rendering: on the same kinds of source it has both rendered and failed, while the caller-identity setting with an empty value rendered every time. 1 operation and 2 cards changed. 1,224 operations, 1,211 live. `docs/formats/value-directory.md` says that the MCP shows a credential input's instruction even when the value-source layer is available.

- **Shape changes**: None.
- **Value changes**:
  - `power-bi/127` (`Gateways_UpdateDatasource`): `evidence.md` `## Service behaviour` says a stored Azure SQL access token is accepted and that what a paginated report then does is not consistent, and that a report on the caller-identity setting shows the caller's identity where it shows one; `use-cases.md` use case 2 no longer says a stored token does not make the report render.

## 2026-11-19

The gateway data source credential cards say what the input takes, and the export status reads declare the error of a failed export. 4 operations and 11 corpus files changed: 2 contracts, 2 value directories and 7 cards. 1,224 operations, 1,211 live.

- **Shape changes**: None.
- **Value changes**:
  - `power-bi/127` (`Gateways_UpdateDatasource`; value directory and 5 cards): the `credentials` input takes an empty string, which with `credentialType` `OAuth2` and `useCallerAADIdentity` `true` makes a data source on a SQL source connect with the caller's own identity; a value that carries no secret, such as `{"credentialData":[]}`; or a binding name; never a password, key or access token. `evidence.md` gains `## Service behaviour` with the service's answers to that setting, to a non-empty value beside it and to a stored access token. The use case and the `when-to-use.md` bullet that described submitting a fresh OAuth token are replaced by the caller-identity setting.
  - `power-bi/124` (`Gateways_CreateDatasource`; value directory and `evidence.md`): the same wording where it was identical, naming a secret-free value or a binding name; no empty value, since the operation does not take OAuth2.
  - `power-bi/212` and `power-bi/284` (`Reports_GetExportToFileStatus[InGroup]`; contract and `evidence.md`): the 200 and 202 responses declare optional `error.code` and `error.message`, which a failed export job carries although the spec's `Export` definition does not declare them.

## 2026-11-17

Corrected definition and folder guidance for paginated reports and corrected the definition requirement in OrgAppAudience guidance. 5 operations and 16 corpus cards changed.

- **Shape changes**: None.
- **Value changes**:
  - `fabric/677` (5 cards): describe the required RDL definition, the optional `folderId` request member and the service's observed handling of the optional format field.
  - `fabric/679` (5 cards): describe definition replacement and direct existing-item folder moves to `fabric/376`.
  - `fabric/542`, `fabric/546` and `fabric/547` (6 cards): align create and sibling guidance with the required OrgAppAudience definition and its parent Org App.

## 2026-11-16 (the four Fabric uploads carry the size Microsoft states)

The declared size of the file in the request body of the four Fabric uploads is the size Microsoft's spec states for each, where it was 16,384 bytes for all four; the one upload for which the spec states no size declares none. 4 operations, 4 contracts, 4 value directories, 4 cards and 2 spec copies changed. 1,224 operations, 1,211 live.

- **Shape changes**:

- `max_decoded_bytes` in `inline_binary` and `inline_multipart_file` may be absent. It is the largest size Microsoft's source states for the content; where the source states none, the contract states none and the service decides (`fabric/258`). An MCP that requires the key refuses that contract.

- **Value changes**:

- `fabric/143` (`Files_Create_Or_Update_Apache_Airflow_Job_File_(beta)`): `max_decoded_bytes` 2,097,152. The spec states "The maximum supported file size is 2 MB.", read as 2 × 1,024 × 1,024 bytes.
- `fabric/256` (`Staging_Upload_Custom_Library_(beta)`) and `fabric/261` (`Staging_UploadCustomLibrary`): `max_decoded_bytes` 104,857,600. The spec states "the maximum request size allowed is 100MB", read as 100 × 1,024 × 1,024 bytes.
- `fabric/258` (`Staging_ImportExternalLibraries`): no `max_decoded_bytes`. The spec states no size for this operation.
- The value directory's instruction for the body and `evidence.md` of each of the four state the same sizes.

## 2026-11-16 (a blob listing entry need not carry Deleted or Snapshot)

`onelake/73` (`Container_ListBlobHierarchySegment`) declares `Blobs.Blob[].Deleted` and `Blobs.Blob[].Snapshot` as not always present. 1 operation, 1 contract and 1 card changed. 1,224 operations, 1,211 live.

- **Shape changes**: None.
- **Value changes**:

- `onelake/73`: `Deleted` and `Snapshot` have `always_present: false`. The spec makes deleted blobs and snapshots optional information requested with `include`, so an entry of a listing that did not ask for them has neither element. `evidence.md` gains `## Response shape`, which also states the XML layout: the root `EnumerationResults` with its two attributes, `Blob` and `BlobPrefix` repeated directly under `Blobs`, and the blob name as the text of `Name`.

## 2026-11-16 (the two OneLake listings describe their records)

The response contracts of `onelake/72` (`FileSystem_ListPaths`) and `onelake/73` (`Container_ListBlobHierarchySegment`) describe the records Microsoft's spec defines, where they declared a list of strings and a string. 2 operations, 2 contracts, 2 cards, 9 new enums and 1 enum mapping changed. 1,224 operations, 1,211 live. A spec copy whose `$ref` names no definition of the copy now fails `check-corpus` and stops `update-operations`.

- **Shape changes**:

- `coercion` on a response member takes a second value, `canonical_boolean_string`, on a `boolean` member: the service may write the member as the string `true` or `false`. An MCP that does not know the value refuses the contract that uses it (`onelake/72`).

- **Value changes**:

- `onelake/72`: each entry of `paths` is a record with `name`, `isDirectory`, `lastModified`, `eTag`, `contentLength`, `owner`, `group`, `permissions`, `EncryptionScope`, `creationTime`, `expiryTime` and `EncryptionContext` (the spec's `PathItem`). `isDirectory` and `contentLength` are also accepted as strings (`coercion`), and `eTag` is also read as `etag` (`aliases`), the name the Path - List reference gives. `evidence.md` gains `## Response shape` and cites that reference; `what-it-does.md` names what a record holds.
- `onelake/73`: `Blobs` is described by its members `Blobs.Blob[]` (name, properties, metadata, tags) and `Blobs.BlobPrefix[]` (the spec's `BlobHierarchyList`, `BlobItem`, `BlobProperties` and `BlobPrefix`).
- Enums 367 to 375 are new, each used by one member of `onelake/73` under `Blobs.Blob[].Properties`: Blob Type, Lease Status, Lease State, Lease Duration, Copy Status, Access Tier, Archive Status, Smart Access Tier and Rehydrate Priority. Enum 322 (Immutability Policy Mode) gains the member `onelake/73` `response:Blobs.Blob[].Properties.ImmutabilityPolicyMode`.

## 2026-11-16 (cards and rule reasons state the operation only)

Cards, rule reasons and documentation no longer name how a fact was found: they state what the operation does and what the contract declares. 225 operations and 228 corpus files changed (204 `evidence.md`, 16 `disambiguation.md`, 4 `what-it-does.md`, 3 value-source files, 1 execution identity); no contract, rule, condition, value name or search term changed. 1,224 operations, 1,211 live.

- **Shape changes**: None.
- **Value changes**:

- Rulings `RR-STARTER-POOL-DELETE` (`fabric/599`), `RR-SQL-ENDPOINT-DELETE` (`fabric/348`) and `M-PBI-226-ID-REFUSED` (`power-bi/226`): the `reason` states the service's behaviour in the present tense; the Starter Pool reason quotes the spec's "reserved custom pool name" line. The rules themselves are unchanged, and the 3 value-source files differ in the reason text only.
- `fabric/344` and `fabric/509` `what-it-does.md`: the sentence on `ipynb` parts rests on the notebook spec's statements that `fabricGitSource` is used when no format is given and that a `.ipynb` part belongs to the `ipynb` format. `fabric/599` `what-it-does.md` states the Starter Pool behaviour plainly. `fabric/705` `what-it-does.md`: the first paragraph calls the list the corpus's only datamart operation.
- 204 evidence cards (114 Fabric, 71 OneLake, 19 Power BI): sections state the service's behaviour and the contract fact that follows from it. The 71 OneLake cards keep their canonical wire key under `## Canonical wire key`; 58 cards lose a section that held only a classification; sections on request and response shapes are named after what they describe (`## Binary request body`, `## Service behaviour — …`). Notes that restated the `is_write` value or a citation check are reduced to the fact they held.
- 16 disambiguation cards (8 Fabric, 8 Power BI) that list no sibling say that the corpus holds none.
- `power-bi/187/execution-identity.json`: the second `authority` entry has the source `corpus` and states the fail-closed restriction; `execution_identity` stays `delegated_only`.
- `docs/earlier-work.md` is removed, with the references to it in AGENTS.md, README.md, CONTRIBUTING.md and `docs/formats/execution-identity.md`. `docs/formats/cards.md` counts 48 section sequences in evidence cards (before: 45). Earlier entries of this changelog are reworded to describe what changed in the corpus.

## 2026-11-16 (a notebook's ipynb parts need the format stated)

The cards of the two operations that create a notebook from a definition say that `ipynb` parts need `definition.format`. 2 cards changed (`fabric/344`, `fabric/509`). 1,224 operations, 1,211 live.

- **Shape changes**: None.
- **Value changes**: one sentence added to `## Limitations` of `what-it-does.md` in both cards.

## 2026-11-16 (a typed item list offers the per-item lists)

Lists read for each record were attached by path, so a typed list such as the notebook list had none, although its records are items and the item list has five (job instances, shortcuts, schedules and others). A list whose records are of the same kind as the general list's now gains the general list's child lists, bound to its own record's ID. 58 typed lists gain the five lists of `fabric/343` (290 conditions); 58 value-source files changed. 1,224 operations, 1,211 live.

- **Shape changes**: None. The new conditions are `child_list` conditions with the basis `rule:child-list-of-kind`.
- **Value changes**: 290 `child_list` conditions added to 58 lists.

## 2026-11-16 (person and people as names of a user principal)

A ruling gives the principal type `User` the everyday names "person" and "people", on the words of two cards. The names serve a plan's conditions and inputs, and the MCP's search applies the same names, so a word has one owner. 8 value lists; the value-source files that take them changed. 1,224 operations, 1,211 live.

- **Shape changes**: None.
- **Value changes**: `meanings` gains `User` → person, people on every input and condition that takes one of the eight principal-type value lists (ruling `VN-PERSON`).

## 2026-11-16 (the rules state how a record is named by a date, a number or an allowed value)

The rules file says that one record may be named by a member its list offers as a date, number or allowed-value condition, and how that pair is compared. No operation's files changed. 1,224 operations, 1,211 live.

- **Shape changes**: `value-source-rules.json`, group `matching`, gains one statement; its digest changes.
- **Value changes**: None.

## 2026-11-16 (the rules state "has no value" and "no record in the child list")

The rules file says what it means for a condition to be stated as having no value, for every kind of condition and for members inside arrays, and what `none` means for a list read for each record. No operation's files changed. 1,224 operations, 1,211 live.

- **Shape changes**: `value-source-rules.json`, group `sets`, gains two statements; its digest changes.
- **Value changes**: None.

## 2026-11-16 (statements the service contradicts, codes offered for equality, names that repeat their value)

Corpus statements Microsoft's service does not honour are corrected, and so are rules that removed or added too much. 194 value-source files, the rules file and the rulings changed. 1,224 operations, 1,211 live.

- **Shape changes**: a `condition_resources` ruling may carry `values` (with optional `names`), which makes the member a `fixed_values` condition with those values. Check `condition_values_ruling_invalid`. The rule text for `meanings` says a name that holds its value is not written, and the fixed-value mapping steps gain one: a word that ends in a value's words maps to the longest such value ("Power BI report" is `Report`), which is what those names were standing in for.
- **Value changes**:
  - `power-bi/226` (update a goal): `body:id` is no longer copied from the selected goal. Ruling `M-PBI-226-SELF` is removed and `M-PBI-226-ID-REFUSED` makes it a gap: the service refuses an update that sends the id with 400 `InvalidPatchRequest` and a list of configurable properties that holds no Id.
  - `fabric/348` (delete an item) does not take an item whose `type` is `SQLEndpoint` (record rule `RR-SQL-ENDPOINT-DELETE`): the service answers such a delete with 400 `OperationNotSupportedForItem`. The rule covers the delete only, not move, update or the bulk forms.
  - A number that is a code is no longer removed from a list's conditions. A stage's `order` (`fabric/38`, `power-bi/261`) is compared for equality; `sourceStageOrder` and `targetStageOrder` (`power-bi/259`), a goal value's `status` (`power-bi/232`, `power-bi/216`) and an ontology's `properties.generation` (`fabric/527`) are offered as the values their sources list, with the names the sources give. 7 conditions on 6 operations. The three duration rulings and the two `created_at` / `updated_at` rulings are unchanged.
  - Value names: a description that only repeats its value with more words is no longer written as a name. 77 values in 35 value lists keep a name (was 349 in 95); the two item-type lists keep 7 named values each (`MLModel`, `MLExperiment`, `GraphQLApi`, and the four ruled names).
  - `jobType` and the other nine inputs with the gap `allowed-values-not-in-contract` are unchanged: no source in the corpus lists their values.

## 2026-11-16 (the encoding a sibling states for a text input)

The value-source layer now says that a text input is base64 when its sibling says so: `payload` when `payloadType` is `InlineBase64`. Until now only the MCP's own configuration knew the field name. 99 inputs in 99 operations carry the declaration (every live operation with a `payload` body member); 99 value-source files and the rules file changed. 1,224 operations, 1,211 live.

- **Shape changes**: a `person` record may carry `encoded: {as, when: {member, values}}`; the vocabulary `encoding` has the one value `base64`; the rules file gains the key `encoded`. Check `encoded_sibling_invalid`.
- **Value changes**: `encoded` added to 99 records.

## 2026-11-16 (several names for a value, filled by rule for every value list)

A value of an allowed-values list may now have several names, and the names are filled for the whole corpus by rule: the short description the source specification gives a value in its own value list becomes a name. 349 values in 95 value lists have a name (before: 1 value in 2 lists, by ruling); in the two item-type lists (enums 8 and 238, 56 values each) 12 values have a name, 9 from the specifications and 3 more from rulings. Three rulings add names in common use that the specifications do not state: `dataset` for `SemanticModel`, `Activator` and `Data Activator` for `Reflex`, `data warehouse` for `Warehouse`, each with the corpus text that uses it. `fabric/347` gets back its two general search terms beside the two added on 2026-11-16. 208 value-source files and 1 card changed. 1,224 operations, 1,211 live.

- **Shape changes**: `meanings` on a value-source record and on a list condition is now value → list of names (was value → one name); the integer stage orders are lists of one name. A `value_names` ruling states a list of names for each value. The rule text (`value-source-rules.json`, `keys.meanings` and the fixed-value mapping steps) says where names come from, that a name is also compared with spaces and separators removed, and that a word fitting several values is asked about with only those values offered.
- **Value changes**: `meanings` is now on 275 records and conditions of 207 operations; 208 value-source files changed. `fabric/347/search-terms.md` has 12 terms.

## 2026-11-16 (an enhanced refresh without a notification option, and a coverage test)

Both refresh contracts marked `notifyOption` as required in the body, although the body is optional and an enhanced refresh must leave the option out, so an enhanced refresh could not be composed. They no longer do. 2 contracts changed; no value-source file changed. 1,224 operations, 1,211 live.

### Shape changes

- None. New test `tools/derive-tests/coverage.test.mjs` counts, over the published value-source files, how many places and operations each derivation rule reaches (date, number and child-list conditions, members inside one, two and three arrays, deep members, content pairs, carried formats, product names) and names the operations whose declarations rest on a ruling (`records`, `sign_in_name`). A rule that came to cover one operation would fail it.

### Value changes

- `power-bi/111` (`Datasets_RefreshDataset`) and `power-bi/184` (`Datasets_RefreshDatasetInGroup`): the body member `notifyOption` is no longer `required`. The spec copy's own description of the member says "This parameter is not applicable to enhanced refreshes or API operations with a service principal", and the cards already say an enhanced refresh must leave it out. With it required, a body holding only `type`, `objects` or another enhanced-refresh member was refused before it was sent. `power-bi/156` (`Dataflows_RefreshDataflow`), whose spec copy says no such thing, is unchanged.

## 2026-11-16 (four declarations a consumer could only read in prose)

Four things that were stated only in words, or not at all, are now data in the value-source layer, so a consumer can act on them: the records of a list an operation does not take, the read option that decides a member of copied content, the operation that takes a user's sign-in name where this one takes an object ID, and the product's own name for an allowed value. 160 value-source files, 2 cards, `value-source-rules.json`, the manifest and the rulings table changed. 1,224 operations, 1,211 live.

### Shape changes

- New optional key `records` on an identity input: `{requires?, excludes?, basis, reason}`, each of the two a list of `{member, values}` on the source list's records. `many.requires` is gone; its one use (`fabric/87`, reports only) is now `records.requires` on the same input. An MCP build must read `records` on the input and no longer `many.requires`.
- New optional key `sign_in_name` on a `gap` record that carries `lookup`: `{for, operations, basis}`.
- New optional key `meanings` on a `fixed_values` condition, as on a `fixed_values` input.
- New optional key `carries` on a content hand-over: `[{input, from_producer}]`.
- Three new rulings groups: `record_rules`, `sign_in_names`, `value_names`. A new generator setting, `content.carried_options`.
- `value-source-rules.json`: `sets` gains the entry on `records` and loses the sentence on `many.requires`; `kinds.gap` describes `sign_in_name`; `meanings` covers product names and conditions; `content` gains the entry on `carries`. The manifest records the new digest and shapes.
- New check failures in the derivation: `record_rule_member_missing`, `record_rule_empty`, `meaning_value_unknown`, `sign_in_name_kind_unknown`, `sign_in_name_operation_missing`, `content_carries_invalid` (and refusals of a malformed ruling). `many_requires_member_missing` is gone. New in `tools/check-corpus` `principal-pointers`: `principal_pointer_not_recorded`, `principal_pointer_not_a_pair`, so the pairs its rule finds and the recorded ones cannot drift apart.

### Value changes

- Ruling `RR-STARTER-POOL-DELETE`: `fabric/599` (`CustomPools_DeleteWorkspaceCustomPool`) does not take the record of `fabric/597` whose `id` is the all-zeros GUID, the workspace's built-in Starter Pool. A delete of that record answers 200 OK and the pool remains, unchanged. `fabric/599/what-it-does.md` and `fabric/597/what-it-does.md` say the same in words. The update of a pool, `fabric/601`, carries no such rule.
- Rulings `SN-WORKSPACE-ROLE`, `SN-PIPELINE-ROLE`, `SN-RESTORE-WORKSPACE` and `SN-LABEL-DELEGATE` record, for a user, `power-bi/245` on `fabric/576`, `power-bi/266` and `power-bi/47` on `fabric/36`, `power-bi/37` on `fabric/574` and `power-bi/44` on `fabric/88`. These are the five pairs the cards already named; each reason quotes the card.
- Ruling `VN-SQL-ANALYTICS-ENDPOINT`: the item type `SQLEndpoint` is named "SQL analytics endpoint" in enums 8 and 238, on 4 inputs and 62 conditions.
- 92 content hand-overs carry `body:definition.format` from the read's `format` option. A copy that asked the read for a format therefore states that format on the create.

## 2026-11-16 (what an accepted refresh returns, and records with no name)

A refresh's 202 answer now declares the two headers its spec copy gives it, so a reply can show the refresh's request ID; a list whose records have no name is shown by its readable text members as well as by its ID and type; and the bulk move of items is found by plainer words. 2 contracts, 4 cards, 48 value-source files (52 lists), `value-source-rules.json` and the manifest changed. 1,224 operations, 1,211 live.

### Shape changes

- None. `value-source-rules.json`: the `sets` entry on `show` says what a list without a name member is shown by; the manifest records the new digest.
- `tools/update-operations`: a response variant whose lifecycle is `accepted_untrackable` keeps the headers its spec copy declares, in every plane (`contract.responseHeaderLifecycles`). Before, only OneLake responses kept their headers. An accepted answer has no body, so its headers are all it returns.

### Value changes

- `power-bi/111` (`Datasets_RefreshDataset`) and `power-bi/184` (`Datasets_RefreshDatasetInGroup`): the 202 variant declares `location` and `x-ms-request-id`, neither always present, as the spec copy does. Their `what-it-does.md` says the 202 means accepted only and that the outcome is read from the refresh history (`power-bi/110`, `power-bi/183`). The lifecycle stays `accepted_untrackable`. The other 17 variants with that lifecycle were compared with their spec copies: none declares a header, so none changed.
- 52 lists in 48 operations whose records have no `displayName` or `name` gain their text members in `show`, by rule and not by ruling. `fabric/575` (workspace role assignments) is now shown by `id`, `principal.type`, `role`, `principal.displayName`, `principal.groupDetails.groupType` and `principal.userDetails.userPrincipalName`; before, by an ID, a principal type and a role, which told a person nothing about whose assignment it was. Members inside arrays stay out of `show`.
- `fabric/347` (`Items_BulkMoveItems`) `search-terms.md`: two of its ten terms are replaced by the words a person uses for a bulk move ("move all items of a workspace into a folder", "move every report in a workspace into a folder").

## 2026-11-15 (a principal looked up by name)

A principal's object ID can now be looked up by name where an installation chose the directory lookup: "kelly@example.com" for `principal.id` of `fabric/22` resolves through the Microsoft Graph user list. Three operations are added on a new plane, `microsoft-graph` (in-file `Graph`): `microsoft-graph/1` lists users, `2` groups and `3` service principals, each with its contract, value directory, execution identity, six cards and value-source file. 1,224 operations, 1,211 live. 22 existing value-source files changed (10 inputs on 10 operations and 9 conditions on 9 lists gain `lookup`), `value-source-rules.json` and the manifest changed with the new rule text, and `index.json`, `routing-index.json`, NOTICE (item 11) and the formats documents name the new plane. The lookup is optional for the consumer: every record that gains it is still the `external:microsoft-entra` gap it was, so a stated object ID works as before and nothing else changed.

### Shape changes

- New plane folder `microsoft-graph`, in-file plane name `Graph`, host `graph.microsoft.com`. An MCP build must have the plane in its provider table to describe or call its operations.
- New optional key `lookup` on a `gap` record and on a condition's gap resource: `{ by, sources }`. `by` is the sibling member that says which kind of thing the value identifies (`body:principal.type`; on a condition, the record's own `response:…principal.type`); `sources` maps each of that member's values that a list can supply to an identity source in the usual shape.
- New optional key `match_filter` on an identity source: `{ input, between, after, escape, join, basis }`. A match on such a source is sent as the list's own request filter, built from the name pairs only (`userPrincipalName eq 'kelly@example.com'`); every record returned is still compared by the matching rules.
- `value-source-rules.json`: `kinds.gap` no longer says an external gap can never be looked up; it says the exact stated value is always accepted and that a gap with `lookup` may be looked up where the consumer has it enabled. `matching` gains two entries, for `match_filter` and for `lookup` (read `by` first; no entry, an unknown `by` or a lookup that is not enabled leaves the gap; on a condition the type condition must be stated in the same set). `reading_a_list` names `match_filter` as the second exception to leaving optional inputs unset.
- A new rulings group, `match_filters`, and a `lookup` key on a gap ruling in `resources`.
- New check failures: `lookup_by_missing`, `lookup_by_without_values`, `lookup_without_sources`, `lookup_value_unknown`, `lookup_source_not_list`, `lookup_source_member_missing`, `lookup_source_unselectable`, `lookup_source_mismatch`, `lookup_source_input_unbound`, `match_filter_input_invalid`, `match_filter_not_ruled`, `match_filter_member_nested`.
- A list on a host named in the generator's `tenant_scope_hosts` setting has scope `tenant`: a directory list enumerates the whole directory without an admin path.

### Value changes

- Ruling `R-PRINCIPAL` is replaced. It still makes a principal's `id` an `external:microsoft-entra` gap, and now names the directory list for each of the sibling type's values `User`, `Group` and `ServicePrincipal`. Inputs: `principal.id` on `fabric/22`, `36`, `80`, `576` and `809`, `principals[].id` on `fabric/50`, `52` and `53`, `newWorkspaceAdminPrincipal.id` on `fabric/574`, `delegatedPrincipal.id` on `fabric/88`. Conditions: `principal.id` on `fabric/21`, `35`, `51`, `79`, `575` and `747`, `creatorPrincipal.id` on `fabric/85`, `89` and `359`. `EntireTenant` and `ServicePrincipalProfile` have no directory list and no entry.
- New ruling `R-ENTRA-MEMBER` keeps `microsoftEntraMembers[].objectId` (inputs of `fabric/355` and `356`, a condition of `fabric/354`) the plain gap it was: it has no type sibling, so no one list can be named for it.
- New ruling `MF-GRAPH-DIRECTORY` gives the three directory lists their `match_filter` (`$filter`, an equality test per name pair). New ruling `CR-GRAPH-APP-ID` makes a service principal's `appId` an `external:microsoft-entra` condition on `microsoft-graph/3`.
- The three lists return only the members a principal is named by: `id`, `displayName`, and `userPrincipalName` and `mail` (users), `mail` (groups) or `appId` (service principals), through a fixed `$select`. `match_on` is `displayName`, `userPrincipalName`, `mail` for users, `displayName`, `mail` for groups and `displayName` for service principals.
- Not covered, and still plain gaps: the 32 other `external:microsoft-entra` inputs and 178 other conditions (tenant IDs, application IDs, `graphId`, `submitter.Id`, `defaultIdentity.id`, `owner.id` and the rest), because each needs its own evidence of which list, if any, holds the value; and sensitivity labels.

## 2026-11-15 (a user named by sign-in name)

Where an operation takes a principal only as its Microsoft Entra object ID and an operation on the other plane makes the same change and takes a user's sign-in name, each card now names the other, so a request that names a user by email address reaches the operation that accepts it. Five pairs, found by a rule and not listed by hand: `fabric/576` with `power-bi/245`, `fabric/36` with `power-bi/266` and `power-bi/47`, `fabric/574` with `power-bi/37`, `fabric/88` with `power-bi/44`. 9 operations, 24 card files. No contract, value-source file or rule text changed.

### Shape changes

- None. The new check `principal-pointers` of `tools/check-corpus` finds the pairs and fails when a card of a pair does not name the other (`principal_pointer_missing`, `principal_pointer_unexplained`); `docs/formats/cards.md` states the rule.

### Value changes

- `what-it-does.md` of `fabric/576`, `fabric/36`, `fabric/574` and `fabric/88`: the first paragraph under `## What it does`, which is the summary a client sees in search and describe, says the principal is given by its object ID and names the Power BI operation that takes a sign-in name.
- `disambiguation.md` of all 9 operations: an entry for the counterpart that says which of the two takes the sign-in name. New entries on `fabric/576`, `power-bi/245`, `fabric/574` and `power-bi/37`; a sentence added to the existing entries on `fabric/36`, `power-bi/266`, `power-bi/47`, `fabric/88` and `power-bi/44`.
- `when-to-use.md` of all 9 operations: one bullet with the same pointer.
- A group or a service principal still needs its object ID on both planes, and the cards say so.

## 2026-11-15 (content an earlier read returns)

An operation whose body takes a whole object or list that a read of the same record collection returns now names that read, so a planned chain can copy the content instead of the person pasting it: `fabric/344` (Create Item) names `fabric/365` (Get Item Definition) for `body:definition`. 138 pairings on 134 inputs in 124 of 1,208 value-source files: 99 item definitions (each of the 98 operations that take `body:definition` paired with the one definition read of its own item type, and bulk import `fabric/827` with bulk export `fabric/826`), and 39 settings and other objects on 35 inputs that a read returns in the shape its write takes (schedules, Spark pools and compute, workspace networking rules, SQL pools, surge protection, data access roles on `fabric/356`, OneLake tags and table columns, dataset scale-out settings, scorecard goals). No member record changed. `value-source-rules.json` and the manifest's digest changed with the new rule text.

### Shape changes

- New optional document key `content`: a list of `{ input, handed_over_by }`. `input` is a top-level body member (`body:<name>`); each `handed_over_by` entry is `{ operation, returns }`, a read and the top-level member of its success response. An entry has no `context`, `unbound`, `basis` or `state`.
- `value-source-rules.json` gains the group `content` (three entries): when the same chain ran the read before this operation, the input is filled from its response, unchanged, and the person is not asked; a member the person states themselves stops the copy; a value that does not fit stops the chain; nothing else is bound.
- `value-source-rules.json`, `hand_over`: the first entry now says those rules are about an identity's `source.handed_over_by`.
- Four new check failures: `content_input_invalid`, `content_producer_invalid`, `content_not_returned`, `content_collection_differs`. A retired operation named under `content` fails `retired_operation_named` like any other.

### Value changes

- 124 files gain `content`. Pairings are derived with no ruling, from four conditions together: a `person` input under the member, a producer that reads, every declared member returned under the same name and type, and the same record collection. Names and types alone pair definitions across item types and principals with role assignments; the collection condition keeps those out.
- Not paired: a typed definition read with the generic `fabric/344` or `fabric/383` (and `fabric/365` with a typed create), because nothing in the corpus ties the generic `type` input to the source item.

## 2026-11-15 (part of a text in a condition)

A text condition of a set may now be stated as a fragment the record's text starts with, ends with or contains ("every workspace whose name contains Test"), beside the whole value it was always compared with. Only the rule text changed: `value-source-rules.json` and the manifest's digest. No operation's value-source file changed (0 of 1,208). The rule covers 1,012 of the 1,018 `value` conditions; the other 6, made by rulings as exact values, stay whole-value. The generator also no longer attaches a list filter to a text condition, which changes no output today; 6 files touched.

### Shape changes

- `value-source-rules.json`, `sets`: three entries reworded. A `value` condition is compared as a whole value or, where the person states a fragment and how it is compared (starts with, ends with, contains), with that fragment after the same normalization (outer white space trimmed, Unicode NFC, case ignored). The fragment is the person's own words. There are no wildcards or patterns. A record whose member is absent, null or not text does not satisfy the condition. A fragment may be one of several included or excluded values; an excluded fragment no record carries stops the chain as an excluded value does. Text is never sent as a filter, whole or as a fragment.
- A fragment applies only to a `value` condition without a `basis`. The 6 with one are exact values and are compared as a whole: `configuration.localTimeZoneId` on `fabric/208`, `fabric/371` and `fabric/763` (`CR-TIME-ZONE`), `refreshSchedule.localTimeZoneId` on `power-bi/14` and `power-bi/80` (`CR-TIME-ZONE-PBI`), and `properties.mlFlowExperimentId` on `fabric/469` (`CR-MLFLOW-EXPERIMENT`).
- `matching` is unchanged: naming one record stays whole-value and takes no fragment.
- No key and no vocabulary value changed. An MCP build that states only whole values still conforms.

### Value changes

- None. The generator now skips a `list_conditions` ruling for a text condition, so such a ruling is unused and fails the check; the two rulings in that group name identities, and no file changed.

## 2026-11-15 (naming one record by more of its fields)

One record can now be named by any text a person can state about it, not only by its name: "the MySql connection" names the connection whose `connectionDetails.type` is MySql (`fabric/15`, read by `fabric/18` and every other operation that takes a connection). `match_on` of an identity source now holds the name first, then every member of the record, at any depth inside objects, that passes the same test that makes a member a `value` condition of a list. 800 of 2,730 sources changed, in 505 value-source files of 505 operations: 696 identity inputs and 104 resources of identity conditions, over 101 supplier lists. 287 members joined (129 distinct paths); no member left any `match_on`. The rule text in `value-source-rules.json` and the manifest are unchanged.

### Shape changes

- None. `match_on` keeps its key and its type; the rule that compares a pair on one of its members as a whole value is unchanged.
- `tools/derive-value-sources.config.json` gains `whole_value_compare` (the comparison that makes text a member a record can be named by) and `match_on.members` (the one number kept: a stage's integer `order`).

### Value changes

- 505 value-source files: `match_on` grows on 800 sources. `fabric/15` gives `displayName`, `connectionDetails.path`, `connectionDetails.type`. Sources with nothing in `match_on`, supplied only by a hand-over, fall from 55 to 17: role assignments are named by their principal (`principal.displayName`, `principal.userDetails.userPrincipalName`, `principal.groupDetails.groupType` on `fabric/21`, `fabric/35`, `fabric/79`, `fabric/575`, `fabric/747`), schedules by their owner and time zone, job instances by job type and error code. The 17 left are on `fabric/753`, `fabric/755`, `fabric/757`, `power-bi/232` and `power-bi/235`.
- Left out by rule, the same for every list: members with allowed values and booleans, members with a declared format, identities, credentials, literal names, text that a `stated_text` ruling leaves out or compares as a date, members a `condition_resources` ruling excludes (descriptions, notes, serialized documents, key material, durations), numbers other than a stage's `order`, members inside arrays, members a list returns only on request, and, on a record that has a name of its own, the members of a nested object with its own identity and name (owner, principal, capacity, tenant key).
- The fixed lists of name-like member names the generator held are gone; every member they admitted is still admitted.

## 2026-11-15 (several values and excluded values in a condition)

A set condition may now be stated with several values of which one must match ("every File or Folder connection") or with values that must not match ("every connection except the Azure Data Lake ones"). Only the rule text changed: `value-source-rules.json` and the manifest's digest. No operation's value-source file changed (0 of 1,208), and none of the conditions or their filters did.

### Shape changes

- `value-source-rules.json`, `sets`: one entry added and five reworded. A condition whose `compare` is `identity`, `fixed_values` or `value` may be stated with several values, as included (the member equals one of them) or as excluded (it equals none of them); each value is resolved as a single value is. A record whose member is absent or null does not satisfy an included condition and satisfies an excluded one. An excluded text value, or identity stated as its value, that no record read carries stops the chain; an included value among several that no record carries is reported with the set. A filter is sent only for a condition stated as one value. Inside an array an excluded condition means no element has the value, and is not stated beside another condition on the same array. A condition resolved once per record takes one value only, and a condition of a child list is never stated as excluded. "Or" across different members is not one set. The manifest records the new digest.
- No key and no vocabulary value changed. An MCP build that states only single values still conforms.

### Value changes

- None.

## 2026-11-15 (conditions at any depth)

A set can now be selected by a field three or more objects deep in a record, such as "every role assignment of kelly@example.com" (`principal.userDetails.userPrincipalName` on `fabric/575`) or "every lakehouse whose SQL endpoint is still provisioning" (`properties.sqlEndpointProperties.provisioningStatus`). The generator no longer limits how deep a condition's member may lie. 317 conditions added on 84 lists of 84 operations: 190 text (80 `userPrincipalName` and 80 `groupType` on 75 operations), 111 identities, 13 members with allowed values or booleans, and 3 dates; 311 are three levels deep, 4 are four and 2 are five. 10 existing identity conditions on 6 operations are bound differently. 84 value-source files changed, with the `sets` rule text in `value-source-rules.json`. 14 new `condition_resources` rulings settle what the rules could not: 3 name an owning list or a gap, 11 exclude a member. 4 conditions published before are withdrawn.

### Shape changes

- A condition's `member` may hold any number of dotted segments inside the record. No key or vocabulary value changed. An MCP build reads the member path one segment at a time, so it needs no change to match these fields.
- `value-source-rules.json`, `sets`: a condition's member is named by its path inside the record and may lie any number of objects deep; a record in which an object on that path is absent or null does not hold the member and meets no condition that states a value or a bound for it. The manifest records the new digest.
- `tools/derive-value-sources.config.json` no longer holds `max_dots_per_level`.

### Value changes

- 84 value-source files gain the conditions above. Of the 111 identities, 82 are Microsoft Entra gaps (80 `aadAppId` by the existing ruling `N-B-ENTRA`, a tenant id and a restore point's initiator), 15 resolve through the connections list `fabric/15`, 5 through the SQL endpoints list `fabric/628`, 4 through the items list `fabric/343`, 4 through the workspaces list `fabric/106`, and 1 is the gap `collection-depends-on-type` (a policy set's scope).
- A nested identity outside arrays whose enclosing object also names its resource's workspace is now resolved in that workspace, by a derived rule: the 4 new item identities (`target.oneLake.itemId` on `fabric/377` and `fabric/398`, `properties.digitalTwinBuilderItemReference.itemId` on `fabric/229`, `settings.environment.itemId` on `fabric/707`) and 10 conditions published before (`properties.itemId` on the two lists of `fabric/301`; `item.itemId` and `creatorItem.itemId` on `fabric/421`, `fabric/516`, `fabric/595` and `fabric/611`) bind `workspaceId` with `from_member` the sibling `workspaceId`, where they were bound to the list's own workspace before and could never match an item of another workspace.
- Left out by ruling, each with its reason: a failure's `relatedResource.resourceId` on 5 operations (3 rulings), a diagnostic of a failed run that the name rule would have labelled an Azure resource id; an environment publish's `targetVersion`, the two halves of a Git change record's own identity (`itemMetadata.itemIdentifier.objectId` and `.logicalId`), two variable references, and a sync error's details.
- Withdrawn, as the same diagnostic one array level down: the 4 conditions on `moreDetails[].relatedResource.resourceId` (`fabric/205`, `fabric/367`, `fabric/761`, `fabric/781`), which were offered as Azure resource ids (2 rulings).

## 2026-11-15 (child-list conditions)

A set can now be selected by what a list read under each record holds, such as "every dataset whose refresh history has a record with status Failed" (`power-bi/160` by its child list `power-bi/183`). 174 child-list conditions added on 48 parent lists of 48 operations, derived by reversing the identity edges; `fabric/106` (workspaces) carries 67 of them. 45 child lists that nothing described before now have a `lists` entry, with 378 conditions of their own. 93 value-source files changed, with the `sets` and `context` rule text in `value-source-rules.json`. 14 new `condition_resources` rulings settle the 23 identity-shaped members on the newly described lists: 12 exclusions (trace ids, a record's own identity, members that are the same on every record of the list) and 2 that name the admin list owning the resource.

### Shape changes

- `compare` gains `child_list`. Such a condition is `{member, compare, child: {operation, records, context}, applied, basis}`: `member` is the record's identity, `child` names the list read for each record and binds every required input of it with `{input, from}` and `{input, from_member}`, `applied` is always `after-reading`, and `basis` is `rule:child-list`. It carries no value, no `resource` and no `filter`. An MCP build that does not know the value cannot plan with the 48 operations that carry it.
- `value-source-rules.json`, `sets`: a child-list condition is met by a record when at least one record of its child list, read once for that record to its end, meets every condition stated for the child list; an empty child list meets none; it never means the latest child record; an unfinished child read with no matching record stops the chain; the child list's reach applies. `context`: `{input, from_member}` is also allowed on a condition's child. The manifest records the new digest.
- A `lists` entry may now describe a list that is no input's source and no condition's resource: a child list.

### Value changes

- 48 value-source files gain child-list conditions and 45 gain a `lists` entry. No existing condition changed.
- Left out by rule: 4 preview operations with a released twin, 12 child lists with a required input the parent record cannot fill, and one read of a single record (`power-bi/81`).

## 2026-11-15 (date and number conditions)

A set can now be selected by a date or a number of the record, such as "every connection not used since January" (`connectionRecency.lastCredentialUsedDateTime`) or "every dataset with more than 3 refresh failures" (`refreshFailures`). 225 conditions added, 121 dates and 104 numbers, on 65 lists of 61 operations, in 61 value-source files, with the `sets` rule text in `value-source-rules.json`. 14 of the dates are timestamps declared as plain text, on 8 lists, marked as dates by the ruling `ST-TIME-AS-TEXT`. 11 new `condition_resources` rulings keep 20 numbers out: codes, durations whose unit is in a sibling member, and times held as integers with no stated unit.

### Shape changes

- `compare` gains `date` and `number`. Such a condition is `{member, compare, applied, basis?, reason?}`; it is always `applied: "after-reading"` and never carries `filter`. An MCP build that does not know the two values cannot plan with the 61 operations that carry them.
- `value-source-rules.json`, `sets`: a date or number condition is stated with a bound (before or after a date, below or above a number, or both for a range), exclusive; a date without a time stands for its whole day in UTC; a relative phrase is converted when the plan is made and the resolved bound is shown to the person; a record whose member is absent, null or unreadable meets no bound; `absent` selects only those records and `or_absent` adds them to a bound. Text, date and number conditions are never sent as filters. The manifest records the new digest.
- Rulings table: a `stated_text` row may carry `compare: "date"`, which makes the members it names date conditions instead of leaving them out.

### Value changes

- 61 value-source files gain the conditions above. No existing condition changed.

## 2026-11-15 (no format versions)

No file carries a format version any more. `schema_version` is removed from every JSON file that had it, 1,221 operations and 4,862 corpus files: `index.json`, `routing-index.json`, `value-source-rules.json`, `capability-gaps.json`, 1,221 contracts, 1,221 execution identities, 1,208 value directories and 1,208 value-source files. The tools no longer write or check it, and the rulings table and the shape manifest no longer carry one. An MCP build that still requires the key refuses this corpus.

### Shape changes

- The top-level key `schema_version` is removed from `index.json`, `routing-index.json`, `value-source-rules.json`, `capability-gaps.json`, and every `operation-contract.json`, `operation-contract-value-directory.json`, `execution-identity.json` and `operation-contract-value-source.json`. No other key or value changed ([docs/compatibility.md](docs/compatibility.md)).

### Value changes

None.

## 2026-11-15 (conditions inside arrays)

A set can now be selected by a field inside an array of the record, such as "every item tagged Finance" (`tags[].displayName`, or `tags[].id` resolved through the tags list), at any depth and on arrays of single values. 327 conditions added on 93 lists of 92 operations, in 92 value-source files, and the `sets` rule text in `value-source-rules.json`.

### Shape changes

- `value-source-rules.json`, `sets`: a condition inside an array is met when an element meets it; conditions on the same array must all be met by one element of it, level by level; an empty or absent array meets none; `show` never holds a member inside an array. `schema_version` stays 2.7; the manifest records the new digest. An MCP build without the array matcher reads such conditions as never met.

### Value changes

- Value sources: 327 conditions added (`value` 170, `identity` 93, `fixed_values` 64), all `after-reading`, none with a `filter`, none in `show`; 32 through two or more arrays and 35 on elements of arrays of single values. `tags[].displayName` and `tags[].id` on 59 Fabric lists (`tags[].id` to `fabric/94`, or `fabric/93` on 2 admin lists). No existing condition, `show`, `match_on` or member record changed.
- Left out: arrays the source describes as "(Empty value)" or returned only through `$expand`, at any depth (the rule of 2026-11-14 for top-level members now covers arrays).
- Rulings: 2 `resources` rows for `tags[].id`; `condition_resources` owning lists for imports' `reports[].id` and `datasets[].id`, a scorecard's `goals[].id` (read per scorecard), `upstreamDataflows[].targetDataflowId` on the admin datasets list, and an eventhouse's `properties.databasesItemIds[]`; exclusions, each with its reason, for array members that name nothing a list returns or that are free text, expressions or JSON; `ST-FORMAT-STRING` and `ST-JSON` also match a leaf starting in lower case, which changes no existing condition.

## 2026-11-15

The corpus now declares a capability Microsoft offers no API for: giving a person access to one Fabric item, which is shared only in the Fabric portal. A new root file, `capability-gaps.json`, says so and names the nearest supported operations, and the cards of two near-matches say what they are not. 3 operations and 7 corpus files: `capability-gaps.json` and 6 cards. `tools/check-corpus` gains the `capability-gaps` check, and `docs/formats/capability-gaps.md` describes the file. The file reaches users only through an MCP build that installs it (its decision 0016); earlier builds never read it. Later the same day: the gap's "is not" statements on `fabric/355`, `356` and `360` moved into the first paragraph of "What it does", which is the part the MCP returns to a client, and `fabric/356` joined the gap's `not` list. 3 operations and 4 corpus files.

### Shape changes

- New optional root file `capability-gaps.json`, `schema_version` 1.0, `document` `capability-gaps` (`docs/formats/capability-gaps.md`, [docs/compatibility.md](docs/compatibility.md)). No other `schema_version` changed; the value-source layer stays 2.7.

### Value changes

- Capability gaps, 1 gap: `item-permissions`, sharing an item, granting item permissions or direct access. Its statement is that neither the Fabric nor the Power BI REST API grants or changes a person's permissions on a single item, except on semantic models through the Power BI dataset user operations, and that an admin can list item permissions but not set them; 4 evidence pages; 15 phrases; nearest operations in order `power-bi/245` (workspace role by email address), `fabric/576` (workspace role by object ID) and `power-bi/192` (one semantic model); not this: `fabric/355` (OneLake data access role), `fabric/360` (external data share) and `fabric/384` (admin listing of item access).
- Cards, 3 operations and 6 cards: `what-it-does.md` of `fabric/355` and `fabric/356` says a data access role governs folders and tables inside the item and does not give access to the item itself; `fabric/360` says the recipient of an external data share is in another Fabric tenant and that it is not a way to share within the tenant. Their `evidence.md` cite the Fabric documentation pages these rest on (`onelake/security/data-access-control-model.md`, `governance/external-data-sharing-overview.md` and `fundamentals/share-items.md`, at the commit NOTICE pins).
- Cards, first paragraph, 3 operations and 3 cards: the sentence saying what each is not, added earlier the same day as a second paragraph of `## What it does` in `fabric/355`, `fabric/356` and `fabric/360`, now ends the first paragraph. The MCP returns only the first paragraph to a client, so the second paragraph reached no one.
- Capability gaps, `item-permissions`: `fabric/356` added to `not` ("Replaces the whole set of OneLake data access roles on the item…"), after `fabric/355`. No other field changed.

## 2026-11-14

The corpus brought in line with Microsoft's published API surface as compared on 2026-11-13 (`tools/upstream-refresh/passes/2026-11-13/`), using the new `tools/update-operations/`. Removed, divergent and unresolved operations are left as they are by that update. In all, 461 operations and 2,254 corpus files were touched: 131 operations added (Fabric 120, OneLake 11), for 1,221 in all, and 330 existing operations changed. The same day the prose cards stopped reproducing text from Microsoft Learn REST reference pages, which have no open licence: 956 operations and 985 cards (the value change on sources of quoted text below). Later the same day the 13 Fabric operations Microsoft no longer publishes became retired stubs that name the operations replacing them, made with the new `retire` action of `tools/update-operations`: 31 operations and 124 corpus files, 98 changed (18 value-source files, `value-source-rules.json`, `index.json` and 78 cards) and 26 removed (the value directory and value-source file of each retired operation); the corpus still holds 1,221 operations, 1,208 of them live. Over the whole day, 1,102 operations and 3,027 corpus files were touched. After that, set conditions were widened from name-like text to any text a person can state: 258 text conditions added on 136 lists of 135 operations, in 135 value-source files; this is not counted in the whole-day total above. Then the contract generator stopped repeating a discriminator of array items under a switched parent and gave response branch members whose scalar type differs by branch their type per branch: 3 operations and 4 files. It also stopped listing a free-form object one branch declares under a name other branches flatten into members: 2 operations and 2 files. Last, request members gained a type per branch as response members have, and every per-branch type carries the branch's format: 4 operations and 4 files. Then set conditions on members a list returns only on request were withdrawn: 21 conditions on 3 operations.

### Shape changes

- `index.json` entries may carry a `retired` object, and a retired operation has no value directory and no value-source file ([docs/formats/index.md](docs/formats/index.md); `value-source-rules.json` says so in `kinds.identity`). No `schema_version` changed.

### Value changes

- Value sources, links, 26 operations and 26 files: the `ST-LINK` ruling is removed, so a text member named as a link (`…Url`, `…Uri`) is now a `compare` `value` condition like other text a person can state. 42 conditions added, among them `webUrl` and `embedUrl` on 11 Power BI lists and `connectionDetails.url`. `docs/value-source-format.md` no longer says links are left out. `schema_version` stays 2.7.
- Value sources, members returned only on request, 3 operations, 3 lists and 3 files: a list is read with its optional inputs unset, so a condition on a member the list returns only when an optional query input asks for it could never match. Such a member is one an optional query input names, among its allowed values or in its source description's "Supports" sentence. 21 conditions are no longer offered: `defaultIdentity.id`, `.displayName` and `.type` on `fabric/343` (`include` `DefaultIdentity`), and the 9 `capacity.*` and `group.*` conditions each on `power-bi/14` and `power-bi/80` (`$expand` "Supports `capacity` and `group`"). The 4 rulings that resolved `capacity.id` and `group.id` there (`CR-REFRESHABLE-CAPACITY-ADMIN`, `CR-REFRESHABLE-CAPACITY`, `CR-REFRESHABLE-GROUP-ADMIN`, `CR-REFRESHABLE-GROUP`) are removed. `docs/value-source-format.md` also states that a path or location is admitted as text a person states, while a member named as a link is left out.
- Contracts, discriminators, 3 operations and 4 files. `tools/update-operations` walked the shared members of a switched record again for every branch and lifted the discriminator of an array's items each time, and it gave a branch member the type of whichever branch sorted first. `fabric/16` listed `connectionDetails.parameters[].dataType` five times in its request (so its contract was refused), now once; its value-source file loses the four repeated `choices`. `fabric/297` and `fabric/301` recorded `filters[].value` as `boolean` although four of the five branches carrying it are numbers; it is now `discriminated_scalar` with `member_types` per branch, as `fabric/225` already records `defaultValue`. The type of `fabric/16` `connectionDetails.parameters[].value` is set by branch in the entry on members typed by branch, below.
- Contracts, members typed by branch, 4 operations and 4 files: `fabric/16` `connectionDetails.parameters[].value` is now `discriminated_scalar` in the request, with `member_types` per `dataType` branch (Text, DateTimeZone, Duration and Time `string`; Date `string` with format `date`; DateTime `string` with format `date-time`; Number `number`; Boolean `boolean`), so a text parameter such as a Web connection's `url` can be sent. A `member_types` entry now carries the branch's format where the contract keeps one, so `fabric/225` `defaultValue` gains `date-time`, `int64` and `double` on three branches and `fabric/297` and `fabric/301` `filters[].value` gain `double` on four. A request member with allowed values on a branch keeps its single type.
- Contracts, shadowed members, 2 operations and 2 files: in the responses of `fabric/297` and `fabric/301`, the `Cribl` and `SAPDatasphere` sources declare `properties` as an object with no members, while the other source types flatten it into `properties.workspaceId`, `properties.itemId` and so on. The contract listed both a `properties` member (marked `recursive`, which it is not) and the flattened members, one name declared twice. The `properties` member is removed and those two branches list no members.
- Value sources, text conditions, 135 operations, 136 lists and 135 files: a string member of a listed record, top-level or one dot deep, becomes a `compare` `value` condition applied after reading when it is text a person can state ([docs/value-source-format.md](docs/value-source-format.md#a-record)), not only when its name is in the name-like list. 258 conditions added (88 top-level on 49 lists, 170 one dot deep on 100 lists; Fabric 175, Power BI 73, OneLake 10), among them `connectionDetails.type` and `connectionDetails.path` on `fabric/15` and `configuredBy` on `power-bi/160`. No existing condition, `show`, `match_on` or member record changed, and `value-source-rules.json` is unchanged, so `schema_version` stays 2.7. Descriptions, members with a declared format, credentials and literal names stay out. Rulings: a new group `stated_text` with 9 rows naming kinds of text that are not conditions (`ST-DESCRIPTION`, `ST-LINK`, `ST-TIME-AS-TEXT`, `ST-JSON`, `ST-CONNECTION-STRING`, `ST-MESSAGE`, `ST-KEY-IDENTIFIER`, `ST-FORMAT-STRING`, `ST-DISPLAY-STRING`), and 22 `condition_resources` exclusions by member name (20 `CR-TEXT-…` for free text, serialized documents, key material, durations and a runtime tag; `CR-OWN-IDENTITY-DELTA-SCHEMA` and `CR-OWN-IDENTITY-DELTA-TABLE` for snake-case own identities).
- Power BI, deprecated, 4 operations and 8 cards: `what-it-does.md` of `power-bi/97`, `98`, `168` and `169` gains a `Deprecated:` paragraph under `## Limitations` naming the operations to use instead (97 → `power-bi/101`; 98 → `power-bi/100` or `99`; 168 → `power-bi/174`; 169 → `power-bi/172` or `171`), and `evidence.md` a `## Deprecation` section citing the Microsoft page. No retirement date is stated by Microsoft. Request: `tools/update-operations/requests/2026-11-14-power-bi-deprecated.json`.
- Fabric, refreshed, 307 operations: spec copies brought to `microsoft/fabric-rest-api-specs` `3f8600f9` (2026-11-10) by a three-way merge with the snapshot `6bc50a0b` as base, so only Microsoft's changes since the snapshot are applied and the corpus's own edits are kept. They are the 184 the pass classed changed, 8 deprecated, 7 divergent and 108 classed unchanged whose contracts still change below the top level (for example `logicalId` in list items and `parameters` in the shared error object). Contracts, value directories and execution identities follow; 39 value-source files rebuilt. Each refreshed operation whose spec copy changed has an `## Upstream change` section in `evidence.md` listing the contract paths that changed. Request: `tools/update-operations/requests/2026-11-14-fabric-refresh.json`. Notable contract changes: `fabric/58`, `59`, `62` and `63` lose the required `preview` query (front matter paths lose `?preview=false`; the routing options of their twin entries become `null`); `fabric/32` and `317` gain an optional `beta` query that enables deployment plan input; `fabric/291` and `298` return a response discriminated by `type` (`CustomEndpoint`, `KafkaEndpoint`); `definition` is optional on `fabric/568` and `581`, which accept `creationPayload`; `options` and other optional members are added on several request bodies.
- Fabric, pinned, 5 operations: `fabric/453` and `455` (no longer published), `674` (unresolved), `623` and `624` (divergent) keep their contracts while shared definitions in their spec files change; their operation entries point at `….pinned` copies of the old definitions.
- Fabric, deprecated, 8 operations: `fabric/251`, `253`, `255`, `256`, `263`, `265`, `268` and `269` gain the `Deprecated:` paragraph and `## Deprecation` section, with the retirement date Microsoft now states, March 31, 2027, and their released versions (250, 252, 260, 261, 262, 264, 266, 267). In the cards of `fabric/250` to `269`, 62 statements of the old date, August 31, 2026, now read March 31, 2027, as the current specification does.
- Fabric cards, 30 operations and 34 cards corrected where the refresh made them false: the `preview` switch of 58, 59, 62 and 63; preview-release statements of 2, 4, 5, 6, 45, 99, 108, 347, 355, 356, 358, 376, 416 to 419; the response of 291 and 298; the `definition` requirement of 568 and 581; the `beta` query of 32 and 317; two search terms of 263 and 265.
- Sensitivity, 2 operations: the Kafka connection strings and JAAS configuration in the responses of `fabric/291` and `298` are marked `credential`.
- Enums: 5 added (`326` to `330`); 7 gain values upstream added (`8` and `238` item types, `30`, `47`, `60`, `62`, `66`).
- Rulings, 9 added for inputs and list conditions the refresh introduced (`M-FABRIC-309-FILE-OBJECT`, `M-FABRIC-309-FILE-LOGICAL`, `CH-GIT-FILE-ITEM-IDENTIFIER`, `M-FABRIC-32-OPTION-SOURCE-ITEM`, `M-FABRIC-317-OPTION-LOGICAL`, `M-DEPLOYMENT-PLAN-LOGICAL-ID`, `CR-ITEM-LOGICAL-ID`, `CR-EVENTSTREAM-DATA-CONNECTION`, `CR-EVENTSTREAM-BUSINESS-EVENT-TYPE`).
- Fabric, new, 120 operations (`fabric/731` to `850`), every operation the pass found new upstream, from `microsoft/fabric-rest-api-specs` `3f8600f9`: admin connections (8), policy sets with their beta policy rules and admin activation (19), Copy job background jobs (8), Custom Stream Connectors (7), data agent topics and beta feedback (10), Dataflow Gen1 upgrade (2), deployment plans (7), Environment pool activations and publish log (3), Monitoring items (9), capacity surge protection (16) and overage configuration (2), Git connection settings (2), OneLake access-time tracking and file soft delete settings (2), `Items_UpdateLogicalId`, Reflex activation query, Shares (7) and Share Subscriptions (5), Warehouse definitions (2), and the released successors of the 9 removed betas: `fabric/759` and `760` (for 165, 166), `780`, `781`, `828` (453, 455, 454), `826`, `827` (345, 346) and `792`, `808` (659, 660), each placed beside its beta in the same spec file and routing entry (twin entries with the released option `null`). Each has its contract, value directory, execution identity from the spec's identity table, six cards (the prose written from the MIT spec text, with no Microsoft Learn wording) and value source; new spec files under `tools/sources/authoring/` for connections, policy sets, custom stream connectors, deployment plans, monitoring, surge protection, overage configuration and shares. `fabric/815` (copy job run) is given a reconciliation read of `fabric/762`, as the corpus does for the dbt job run. Request: `tools/update-operations/requests/2026-11-14-fabric-add.json`. The 9 removed betas are pinned and unchanged.
- Fabric, read effect, 9 of the new operations and 63 files: `fabric/818`, `824`, `832`, `839`, `845`, `848` (get definition), `820` (feedback search), `843` (activation query) and `826` (bulk export) are POSTs that change nothing; their spec copies gain `x-spotultra-effect` `read` and their contracts `effect` `read`, as the corpus gives existing get-definition, search and export POSTs, and all six cards of each now say `is_write: false`. Request: `tools/update-operations/requests/2026-11-14-fabric-read-effects.json`.
- Enums: 36 added (`331` to `366`); `138` gains a value.
- Rulings, 9 added (`C-JOB-INSTANCE-COPY-JOB`, `C-ADMIN-WORKSPACE-POLICY-SETS`, `C-ENVIRONMENT-POOL-ACTIVATIONS`, `C-DATA-AGENT-FEEDBACK`, `M-FABRIC-802-LOGICAL-ID`, `M-FABRIC-822-GEN1-DATAFLOW`, `M-FABRIC-827-OPTION-LOGICAL`, `M-FABRIC-836-SCOPE-ID`, `CR-MODIFIED-BY-USER`) and 1 changed: `M-DEPLOYMENT-PLAN-LOGICAL-ID` now takes the deployment plan's logical id from the new deployment plans list (`fabric/774`) and covers `fabric/827`.
- Fabric, left as they are: the 13 removed operations, until they were retired (below); 12 divergent operations (`fabric/542`, whose spec copy requires `definition` although Microsoft's never did, among them) and `fabric/357`, whose spec copy and contract keep the `preview` switch Microsoft never published, as do 355 and 358; the unresolved `fabric/674`. Error-response differences are not recorded: contracts hold only success responses.
- OneLake, new, 11 operations and 110 files: `onelake/72` `FileSystem_ListPaths` and `onelake/73` `Container_ListBlobHierarchySegment` (the two workspace listings `docs/onelake/onelake-api-parity.md` shows as examples; Azure Storage specs `df78633c`, service version `2026-06-06`), and nine table endpoints from the fabric-docs table-API pages at `3ae7afc7`: Iceberg check namespace (`74`), check table (`75`), create table (`76`), commit table updates (`77`), drop table (`78`) and load table credentials (`79`); endpoint discovery (`80`); get and set additional table metadata (`81`, `82`). Each has its contract, value directory, execution identity (`either`, from `docs/onelake/onelake-access-api.md`), six cards, derived value source, and new spec copy under `tools/sources/authoring/onelake/actions/`. The `config` of `79`'s credentials is marked `sensitivity` `credential`. Index, routing (11 new selector entries) and 2 new enums (`324`, `325`) with the register.
- OneLake, changed, 1 operation: `onelake/67` (Iceberg get table) gains the optional `X-Iceberg-Access-Delegation` header and the `storage-credentials` response member (its `config` marked as a credential), which the table-API pages now document; contract, value directory, value source and spec copy.
- OneLake cards, 4 operations and 8 cards: the bullet saying the Iceberg endpoint is read-only, true at the snapshot but no longer, is replaced in `what-it-does.md` and `evidence.md` of `onelake/67` to `70`.
- Rulings, 6 added (`C-TABLE-API-WORKSPACE`, `C-TABLE-API-ITEM`, `C-TABLE-METADATA-WORKSPACE`, `C-TABLE-METADATA-ITEM`, `C-TABLE-METADATA-SCHEMA`, `C-TABLE-METADATA-TABLE`) for the path inputs of `onelake/80` to `82`.
- OneLake, not admitted: the table read API (`/read`, `/readStream`) runs on a host learned at run time from endpoint discovery; a contract takes one fixed host, so it would need a format change. 41 Azure Storage operations: 8 repeat a call the corpus already models under its DFS name or as `onelake/73` (`Blob_Delete` = `onelake/42`, `Blob_Download` = `43`, `Blob_SetExpiry` = `58`, `Blob_Undelete` = `59`, `Path_AppendData` = `49`, `Path_FlushData` = `50`, `PageBlob_GetPageRangesDiff` = `4`, `FileSystem_ListBlobHierarchySegment` = `73`); 8 are account-level (the seven `Service_*` and `Blob_GetAccountInfo`) and 15 workspace-level writes or leases (`Container_Create`, `Delete`, `Rename`, `Restore`, `SetMetadata`, `SetAccessPolicy`, `SubmitBatch`, the five container leases, `FileSystem_Create`, `Delete`, `SetProperties`), which the parity page excludes; 2 are workspace-level reads the page does not show (`Container_ListBlobs` without a delimiter, `Container_FindBlobsByTags`); `Path_SetAccessControl` and `Path_SetAccessControlRecursive` are rejected by OneLake; 4 exist only in service version `2027-03-07`, newer than the version the corpus pins (`Blob_GetLayout`, `Container_CreateSession` and the two Apache Arrow listings); `PageBlob_Resize` and `PageBlob_SetSequenceNumber` are covered only by the page's general parity statement, with no example.
- Cards, sources of quoted text, 956 operations and 985 files (Fabric 670, Power BI 286; 954 `evidence.md`, 20 `what-it-does.md`, 5 `search-terms.md`, 3 `disambiguation.md`, 2 `when-to-use.md`, 1 `use-cases.md`): no card reproduces Microsoft Learn REST reference text any more (NOTICE item 5). Measured by `tools/card-sources` against each operation's spec copy, the fabric-docs repository at `11756225` and the cited pages, 5,272 passages in 985 cards were quoted from, or presented as the wording of, a reference page: 4,643 are verbatim in the operation's MIT spec copy, 86 in the CC BY Fabric documentation, and 543 in neither (31 of them under 9 pages Microsoft has retired). Spec matches now stand under a `` ### `tools/sources/authoring/….json` (spec record) `` heading in 953 cards, each quotation followed by its JSON-path locator. Documentation matches stand under the file's GitHub URL at the pinned commit in 32 cards, and the 39 `learn.microsoft.com/…/fabric/` headings they emptied are removed. The rest is restated in the cards' own words with every fact kept, and two independent reviews of the 491 restated units led to 87 corrections. Sample requests and responses found only on reference pages are described by their shape from the contract, with no sample value or GUID, in 321 cards. Reference pages stay linked as headings; the 4 left with nothing beneath them say that no text from them is reproduced. `fabric/256`: the forum reply's request fragment is removed and the part name it reports is stated with its link. `power-bi/219`: `$expand` is quoted from the spec. Of the 131 operations added this day, none cites a reference page; two lines a corpus-wide comparison flagged (`fabric/801`, `832`) are reworded. `node tools/card-sources/cli.mjs check` now enforces the rule ([docs/formats/cards.md](docs/formats/cards.md#sources-and-quotation)).
- Cards corrected after review, 111 operations and 112 files (Fabric 83, Power BI 28; 110 `evidence.md`, 2 `what-it-does.md`), all among the 985 cards above, so the day's totals are unchanged. Two further independent reviews of the restated passages, one against the replaced wording and the contracts (53 findings) and one against the live reference pages (56), led to corrections for 108 findings (some named the same passage); one finding was not acted on, since the format lets a spec quotation differ in markup and punctuation. Facts the rewrite had dropped are stated again: definition part names (`copyjob-content.json`, `queryMetadata.json`, `mashup.pq`, `lakehouse.metadata.json` and others) in 20 cards, the only `$filter` of `power-bi/45`, named error codes, enum and status values, and the item type in five list and get responses. Claims the contract or spec copy does not support are corrected (`members` required in `fabric/355`, `scope` required in `fabric/166`, no presence rule in `fabric/482`, `minNodeCount` in `fabric/125` and `127`). Wording that still followed a page sentence is restructured, and wording that is verbatim in the operation's spec copy is quoted under its spec-record heading instead (31 locators in 19 cards). `fabric/568` and `581` no longer call `definition` required, and `fabric/58`, `59`, `62` and `63` no longer tell callers to send `preview=false`, as their contracts and spec copies say. The link of `fabric/627` now names the live page.
- Fabric, retired, 13 operations and 105 files: `fabric/60`, `61`, `64`, `65` (the admin domain previews, replaced by `fabric/58`, `59`, `62`, `63`), `165`, `166` (mirrored-catalog discovery betas, by `759`, `760`), `345`, `346` (bulk export and import betas, by `826`, `827`), `453`, `454`, `455` (mirrored-catalog monitoring and refresh betas, by `780`, `828`, `781`) and `659`, `660` (SQL pools configuration betas, by `792`, `808`), as judged in `tools/upstream-refresh/passes/2026-11-14/decisions.json`. Each index entry gains `retired` with `removed_on` `null` (no recorded evidence states the day Microsoft removed them; the March 31, 2026 switch date the preview notices announced is not one) and evidence saying they are published at `microsoft/fabric-rest-api-specs` `6bc50a0b` (2026-08-25) and absent at `3f8600f9` (2026-11-10). `operation-contract-value-directory.json` and `operation-contract-value-source.json` are removed (26 files). `what-it-does.md`, `when-to-use.md`, `use-cases.md`, `disambiguation.md` and `evidence.md` are reduced to the retirement statement, front matter unchanged; the first paragraph under `## What it does` names the replacement, and `evidence.md` keeps `## Spec source` and gains `## Retirement` with the last published location (65 cards). `search-terms.md` keeps its terms and gains the old operation name and the method and path (13 cards). Contracts, execution identities, spec copies and routing entries are unchanged. Request: `tools/update-operations/requests/2026-11-14-fabric-retire.json`.
- Value sources, 16 operations: 15 live operations no longer list `fabric/65` (retired) as a hand-over of a domain id, leaving `fabric/63`, its replacement (`fabric/46`, `48` to `59`, `63` and `95`); `fabric/827`'s optional `beta` query is now `fixed_values` `[false, true]` (`rule:boolean`) instead of fixed to `false` (`rule:variant-flag`), since its beta twin `fabric/346` is retired and no longer forms a released/beta pair, so the caller may set it as the contract and spec allow.
- Rulings, 1 changed: `M-EXISTING-CATALOG-SCOPE` now covers `fabric/759` (`parent`) and `fabric/760` (`scope`), the released successors of `fabric/165` and `166`, whose spec copies describe the same root-first namespace segments, instead of the betas. Their records go from `rule:free-value` to the ruling, gaining `existing` `catalog-namespace-path`; 2 value-source files.

## 2026-11-13

Initial publication of the corpus: 1,090 operations and 11,550 files. The same day the repository scaffolding was added (this changelog, AGENTS.md, LICENSE, NOTICE, the format and compatibility pages under `docs/`, the structural check `tools/check-corpus/` and a check workflow), touching no operation and no corpus file.

### Shape changes

None: this is the first publication. The formats as published:

- `operation-contract-value-source.json` and `value-source-rules.json`: `schema_version` 2.7
- `operation-contract.json`: 3.0
- `operation-contract-value-directory.json` and `execution-identity.json`: 1.0
- `index.json`: 1.0; `routing-index.json`: 2.0
- `enum/{n}/enum.json` and `mapping.json` carry no `schema_version`.

### Value changes

- 1,090 operations: Fabric 729, Power BI 290, OneLake 71.
- 20 evidence cards (13 Fabric, 7 Power BI): request identifiers replaced with placeholders such as `<request-id-1>`, and 7 citations reworded so they no longer name a path outside the repository.
- 11,550 corpus files: 10 per operation (10,900); 323 enums with two files each, plus the enum register (647); `index.json`, `routing-index.json` and `value-source-rules.json`.
- Enum mappings, 1 operation and 2 files: `enum/45/mapping.json` and `enum/46/mapping.json` now list `fabric/674` (`response:invokeType` and `response:status`), which its contract names. Every contract `enum_ref` is now listed in its enum's mapping; `usage` entries go from 1,925 to 1,927.
- Enum register, 1 file (`enum/index-enum.md`) and 21 rows: the missing row for `enum/303` added, and 20 rows corrected to the JSON files (`plane/ids` is the number of distinct `plane_id` in `usage`, `Members` the number of `usage` entries). 18 rows disagreed with the files: `enum/52` and `enum/286` on both counts, and 16 rows on `Members` only, where the register had counted a member once per response variant instead of once per mapping entry (94, 95, 150, 157, 158, 159, 161, 162, 163, 164, 165, 166, 176, 185, 189, 190). Rows 45 and 46 follow the mapping change above. The register now has 323 rows and every row equals the files.
- Card front matter, 22 operations and 117 cards: `is_write` set to `false` in the cards of the 22 operations whose contract has `effect: "read"` but whose cards said `true`, all six cards in 7 operations (`fabric/14`, `678`, `716`, `power-bi/104`, `177`, `289`, `290`) and every card but `evidence.md` in 15 (`fabric/73`, `77`, `195`, `204`, `248`, `276`, `294`, `325`, `365`, `390`, `397`, `408`, `494`, `642`, `650`). `is_write` is now `false` exactly when the method is `GET` or `HEAD` or the contract has `effect: "read"`, in all six cards of all 1,090 operations. Card prose is unchanged.
- Card prose, 1 operation and 1 file: `fabric/494/what-it-does.md` no longer says the operation is marked as a write; it now agrees with its front matter and contract.
- Routing index, 2 operations and 1 file (`routing-index.json`): the selector of `onelake/26` now requires `x-ms-copy-source` to be `present` instead of `absent`, as its contract and source spec require the header; the selector of `onelake/51` no longer requires `position` to be `absent`, since its contract accepts `position` and `action` `setProperties` alone separates it from `onelake/49` and `onelake/50`. Conditions go from 385 to 383 `absent` and from 19 to 20 `present`. No condition now says `absent` for a member the contract requires. The `absent` conditions on optional members of `onelake/44`, `57`, `60` and `61` are unchanged: each separates its option from a sibling.
- Card front matter, 3 operations and 18 cards: `?preview=true` added to the front matter `path` of all six cards of `fabric/355`, `fabric/357` and `fabric/358`, and to the `## Operation` line of their `what-it-does.md`, as their source spec says the required `preview` parameter must be `true`. All 71 operations with a `beta` or `preview` query flag now fix its value in the front matter `path`. Their contracts, routing entries and value-source files are unchanged.
- Card headings, 32 operations and 42 cards: the H1 of the 12 cards of `power-bi/289` and `power-bi/290` now says `PowerBI` instead of `Power BI`, and 173 disambiguation `###` headings in 32 cards now write the plane in the in-file spelling: 162 `fabric` and 6 `power-bi` headings, 2 `Power BI` headings, and the 3 `versus` headings of `fabric/41`, `42` and `43`, which now name only the Power BI operation they compare with. Every H1 and all 5,825 disambiguation headings now use `Fabric`, `PowerBI` or `OneLake`.
