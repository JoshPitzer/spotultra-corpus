# Upstream refresh

How to find out which corpus operations Microsoft has retired, changed or deprecated, and which new operations it publishes, and how to record each pass so the next one can start from it.

The corpus's contracts, indexes and cards were first written from a snapshot of Microsoft's published API surface taken in late August 2026, and on 2026-11-14 brought in line with the surface as compared on 2026-11-13; Fabric was brought in line again on 2026-12-12, with `fabric-rest-api-specs` `f9be01fe`. This process compares the corpus against what Microsoft publishes now. It **finds and classifies** differences. For the pages behind the [item definitions](../CONTRIBUTING.md#maintain-an-item-definition) it only says which ones changed: see [Pages behind the item definitions](#pages-behind-the-item-definitions). It does not edit the corpus: the changes a pass leads to are made with `tools/update-operations`, by the procedure in [CONTRIBUTING.md](../CONTRIBUTING.md).

The tooling is in `tools/upstream-refresh/`. It reads the corpus and never writes into the repository: its comparisons and baselines are records of a run, written to a records folder outside the repository (`<records>` below). Its [README](../tools/upstream-refresh/README.md) describes the tool itself: its commands and options, the cache and how it is verified, the configuration and the code layout. This page describes the process.

## Where each plane's upstream lives

| plane | source id | upstream | what it gives | how it is pinned |
| --- | --- | --- | --- | --- |
| Fabric | `fabric-rest-api-specs` | `github.com/microsoft/fabric-rest-api-specs`, every `*/swagger.json` (the Learn reference under `learn.microsoft.com/rest/api/fabric` is generated from it) | OpenAPI 2.0 operations, including the `?beta=true` and `?preview=true` variants under `x-ms-paths` | git commit |
| Power BI | `power-bi-learn` | the Learn REST reference, `learn.microsoft.com/en-us/rest/api/power-bi`: its `toc.json` and every operation page, read as Markdown (`Accept: text/markdown`) | method, path, URI parameters, request body, responses and their definitions, deprecation notes; each page also states `updated_at` and the commit of Microsoft's (private) docs repository | retrieval date plus a SHA-256 of every page |
| OneLake (Blob and DFS) | `azure-storage-specs` | `github.com/Azure/azure-rest-api-specs`, `specification/storage/data-plane/{BlobStorage,DataLakeStorage}/stable/<version>/generated_*.json` | Azure Storage operations, which OneLake serves | git commit, plus the pinned service version in `config.json` |
| OneLake (tables) | `fabric-docs-table-apis` | `github.com/MicrosoftDocs/fabric-docs`, `docs/onelake/table-apis/*.md` | the Iceberg, Delta and other OneLake table endpoints, as the docs list them | git commit |

Microsoft Graph (`microsoft-graph`) has no upstream source: its 3 operations are always reported as `unresolved` (or `removed` without `--previous`).

Why these:

- When the corpus was built, its 729 Fabric operations were written from source specs under `tools/sources/authoring/` that matched `fabric-rest-api-specs` commit `6bc50a0b` (2026-08-25). The first upstream-refresh pass recorded 728 of them as matching it operation for operation; that pass is not kept in this repository, so the tally cannot be reproduced from it. The one that did not match, fabric/674, has no published operation of its own: it was authored from the documented 202 `Location` tracking template of `fabric/196` (its `evidence.md`, "Unresolved"). The update of 2026-11-14 brought the spec copies of 307 operations to `3f8600f9` (2026-11-10) and added 120 operations (fabric/731 to 850), for 849 in all, 13 of them retired stubs. The update of 2026-12-12 brought Fabric to `f9be01fe` (2026-12-08) and added 69 operations (fabric/851 to 927), for 918 in all, 14 of them retired stubs.
- `github.com/microsoft/PowerBI-CSharp` (`sdk/swaggers/swagger.json`) holds 287 of the 290 Power BI operations, but it was last released in March 2026 and lacks operations that Learn publishes, such as `executeDaxQueries`. Learn is the only current, complete published surface for Power BI. Its pages are generated from a private repository (`MicrosoftDocs/powerbi-rest-api-docs-pr`), so Learn cannot be read at a past date.
- The OneLake evidence cards name the commits they were authored from: `azure-rest-api-specs` `df78633c` with Storage service version `2026-06-06`, and `fabric-docs` `11756225` (the cards of `onelake/72` to `82` cite `fabric-docs` `3ae7afc7` instead, and those of `onelake/67` to `70` also cite it for a later change; those of `onelake/83` to `85` cite `azure-rest-api-specs` `99aa1b09`, and those of `onelake/69` and `70` also cite `fabric-docs` `ac13761e`). The cards of the 15 retired OneLake operations cite `99aa1b09` as where Azure Storage still publishes them. `docs/onelake/onelake-api-parity.md` in fabric-docs says which Storage behaviours OneLake supports. Applying it is a judgement step (see below).

## What you need

- Node.js 18 or later, and `git` on the path. There are no packages to install.
- Network access for `fetch` only. `compare`, `baseline` and the tests run offline.
- A cache directory **outside** this repository. The tool refuses a cache path inside it, so upstream repositories are never vendored here. Git sources are blobless clones, sparse where `config.json` says so. The Learn cache is about 310 small Markdown files.

## Running a pass

Run every command from the repository root. Below, `<cache>` is the cache directory and `<date>` is the pass date (`YYYY-MM-DD`).

1. Fetch every source at its configured ref (`main` for git sources):

   ```bash
   node tools/upstream-refresh/refresh.mjs fetch --cache <cache>
   ```

   `--source <id>` fetches one source and can be repeated. `--ref <id>=<commit or branch>` pins a git source, also repeatable. Each fetch is recorded in `<cache>/manifest.json`: for git sources the commit and its commit date, for Learn the retrieval date (UTC) and every page's SHA-256. The Learn fetch makes about 310 requests, 150 ms apart, and takes a few minutes. It downloads into a temporary directory inside the cache and replaces the cached pages and their manifest entry only when every page has arrived and is a page kind the configuration recognises; a failed fetch leaves the previous pages and manifest entry as they were.

2. Compare against the previous baseline:

   ```bash
   node tools/upstream-refresh/refresh.mjs compare --cache <cache> --previous <records>/upstream-refresh/baseline/<latest>.json --out <records>/upstream-refresh/passes/<date>/comparison.json --markdown <records>/upstream-refresh/passes/<date>/comparison.md
   ```

   Without `--markdown`, the Markdown report goes to standard output. `--previous` must be a baseline file; a comparison result is refused. Without `--previous`, nothing can be dated: a difference cannot be told apart from one that already existed, and an unmatched corpus operation is reported as removed, not unresolved. `--as-of <YYYY-MM-DD>` overrides the date that deprecation dates are judged against; it must be a calendar date, and by default it is the latest commit or retrieval date among the inputs, never the clock.

   Before reading a source, `compare` (like `baseline`) checks the cache against its manifest and stops, asking you to fetch again, when a checkout is not at the recorded commit or has been changed, or a Learn page is missing or no longer matches its recorded digest. It also stops when a source has lost more than `comparison.maximumDropShare` (10%) of the operations the previous baseline records for it, because that almost always means a broken or partial input. If the removal is real, run it again with `--accept-drop <source id>`; the result records the accepted drop.

3. Review the result (next sections) and write `<records>/upstream-refresh/passes/<date>/decisions.json`.

4. Record the new baseline:

   ```bash
   node tools/upstream-refresh/refresh.mjs baseline --cache <cache> --out <records>/upstream-refresh/baseline/<date>.json
   ```

   The next pass uses this file as its `--previous`. `--source <id>` limits a baseline to some sources; that is how the snapshot baseline was made.

5. Write the findings report as `<records>/upstream-refresh/findings/upstream-refresh-findings-<date>.md`, in the shape of the earlier reports there.

### Pages behind the item definitions

Every page in `definition_sources` of `items/index.json` is part of the pass. `fetch` reads each one once and records the SHA-256 of its text in the manifest. `baseline` stores the digests, and `compare` holds the pages of today against those of `--previous`. The result has every page with its class and the items that use it. The report counts the classes and lists the pages a person has to read again:

| Class | Meaning |
| --- | --- |
| `changed` | The text differs from the previous baseline. |
| `missing` | The page answered 404 or 410. |
| `unread` | The page could not be read. The report gives the reason; fetch again. |
| `undated` | The previous baseline has no digest of the page, because it was missing or could not be read then. There is nothing to compare with. |
| `by-hand` | The page has no text of its own to compare, such as a folder on GitHub. |
| `new` | The previous baseline does not have the page. Counted, not listed: it was read when the entry was written. |
| `unchanged` | Counted, not listed. |

A page of Microsoft Learn is compared without its front matter, whose dates change without the text. An unreadable page does not stop the pass.

A pass without earlier digests can only record them. The first baseline with pages is taken with steps 1 and 4 above, soon after the entries were last read (`read_on`). `--source item-definition-pages` fetches or records the pages alone, but a baseline made that way holds no operations, so take the pages together with the other sources. A baseline made with `--source` for other sources holds no pages, and the next pass can then only record them.

Read a listed page and judge the change by [Maintain an item definition](../CONTRIBUTING.md#maintain-an-item-definition). `read_on` is changed by hand, when a person has read the page.

Run the tests with:

```bash
node --test tools/upstream-refresh/test/
```

They use small fixtures in `tools/upstream-refresh/test/fixtures/` and need no network.

### Reproducing a pass

The output is deterministic: for the same cache, previous baseline, corpus and version of the tool (its code and maintained inputs listed under Configuration), `compare` writes byte-identical files on every machine. Records are sorted by code unit, never by the locale, and nothing inside the compared output is a timestamp of the run. To reproduce a past pass, fetch each git source with `--ref <id>=<commit>` from that pass's baseline and run the tool as it was on the pass's date. Learn cannot be fetched as it was, so keep the cache of any pass you may need to reproduce. The page digests in the baseline show whether a cache is the same one.

The passes of 2026-11-13 and 2026-11-14 and their baselines, kept in the records folder, were written by an earlier version of the tool, and the current version does not reproduce them byte for byte. From the same inputs it also writes the result's `configuration` section, `releaseSwitch` on records matched by released route, `previousMatchedBy` on removed records and `duplicates` where upstream publishes two records with one key; `inputs.previous.file` is the baseline's file name rather than its repository path; the Markdown report gains a line on the tool configuration and a "Duplicate upstream keys" section; and a baseline gains `configuration` digests, `subtypes` in Fabric signatures and `notice` in lifecycles. Because those baselines record no subtypes or notices, the first pass against one of them reports existing subtype differences, and any notice upstream that the spec copy lacks, as `changed` once (see "How changes are dated").

The snapshot baseline `<records>/upstream-refresh/baseline/2026-08-corpus-snapshot.json` was made this way, from the commits the corpus was built from:

```bash
node tools/upstream-refresh/refresh.mjs fetch --cache <snapshot-cache> --source fabric-rest-api-specs --source azure-storage-specs --source fabric-docs-table-apis --ref fabric-rest-api-specs=6bc50a0b1502fce598bb0257fc077be07c7e2279 --ref azure-storage-specs=df78633c3e09ab1455f524ed5917268668bc60fb --ref fabric-docs-table-apis=117562257ca0b91d0b8002314ea1e0288c9b85b9
```

```bash
node tools/upstream-refresh/refresh.mjs baseline --cache <snapshot-cache> --source fabric-rest-api-specs --source azure-storage-specs --source fabric-docs-table-apis --out <records>/upstream-refresh/baseline/2026-08-corpus-snapshot.json
```

For Fabric, `6bc50a0b` was chosen from the weekly commits of August 2026 as the one with the fewest differences from the corpus source specs. `ace2b54c` (2026-08-18) ties with it, and `6bc50a0b` is the later of the two. Power BI has no snapshot baseline, because Learn has no history (see "How changes are dated").

## How the comparison works

**Corpus side.** For each id in `index.json`, the tool reads the contract (`{plane}/{id}/operation-contract/operation-contract.json`) and the source spec operation that `index.json` cites (the one carrying that id in `x-spotultra-spotultra-id` and the plane in `x-spotultra-plane`). The spec gives the request path key, which keeps `?beta=true` and `?preview=true` variants apart, along with the inputs, responses and lifecycle text. The contract adds any path, query or header input that the spec lacks. Nothing else is read from the contract: its body and response members are not compared, so a change made to a contract without the same change in its spec copy is not seen.

**Upstream side.** Each source's format reader turns upstream into the same record: method, path key, operation id, signature and lifecycle, with evidence (file, JSON pointer and URL at the commit, or page URL with `updated_at`). When two upstream records share a match key, the first is compared and the others are kept as `duplicates`.

**Matching.** Each source has a `match` mode in `config.json`:

- `path-with-query` (Fabric): method + path with placeholders blanked, plus any fixed query switch such as `beta=true`. A corpus operation that finds no exact match is matched to the upstream operation at the same method, path and other query values when exactly one of the two carries a release switch set to false (`beta=false` or `preview=false`). This works in both directions: it finds a switch that upstream has dropped as well as one it has added. The record has `matchedBy: released-route` and `releaseSwitch` (`corpus` and `upstream`: the switch each side carries, or `null`). The previous baseline is searched the same way.
- `path` (Power BI, OneLake tables): method + path with placeholders blanked, without the query.
- `operation-id` (OneLake Storage): the Storage operation id. The OneLake operations the corpus derived from a donor operation (`OneLakeStorage_*`) are mapped to that donor in `config.json` → `derived`. They are checked for the donor's presence only, because their inputs differ from the donor's by design.

Several corpus operations may match one upstream operation. Examples are OneLake's `Path_Update` split by `action`, or one Fabric operation id reused across item types.

**Signature.** For a matched pair, the aspects listed in the source's `compare` are compared:

- `parameters`: path, query and header inputs, with `!` for required;
- `body`: top-level request body members;
- `responses`: statuses and the top-level members of each response, without required marks, because Learn does not show them for responses. Statuses from `comparison.errorStatus` (400) up are reported as `errors` and never make an operation `changed` (see "How changes are dated");
- `subtypes` (Fabric only): when a top-level body or response schema declares a `discriminator`, the members each subtype adds, written `<discriminator value>.<member>`. The tool's README says which subtypes it cannot find;
- `longRunning`;
- `preview`;
- `notice`: a deprecation notice that does not deprecate the operation (see Lifecycle);
- `method`, for operation-id matching only.

OneLake table endpoints have no signature in the docs, so only their presence is compared.

**Lifecycle.** An operation is deprecated only when upstream sets `deprecated: true`, or when its own text states that the operation is deprecated. The patterns are `lifecycle.deprecationPatterns` in `config.json`: "This [beta or preview] API [call] is, will be or has been deprecated or retired". A released operation that says it is "a release version of a beta version due to be deprecated" is **not** itself deprecated. The first date in the statement becomes `date`, and the `/rest/api/...` links in it become `links`. A "Deprecation Notice" heading without such a statement (`lifecycle.noticePatterns`) may concern a property or a default value rather than the operation, so it is recorded as the operation's `notice` and compared as the `notice` aspect: it makes the operation `changed` when it appeared since the previous baseline and `divergent` when it was already there, never `deprecated`.

## Classes

Every difference below is between upstream and the corpus side described above: the authoring spec copy plus the contract's parameters, not the contract's body and response members.

| class | meaning |
| --- | --- |
| `new` | published upstream, no corpus operation matches, and the source's `exclusions` do not list it. `previouslyPublished` says whether it was already in the previous baseline (an earlier omission, not a new API) |
| `removed` | the corpus operation matches nothing upstream now, but matched the previous baseline (`previousMatchedBy` says how) |
| `retired` | the corpus operation is a retired stub: its `index.json` entry carries `retired`. It is reported with `replacedBy` and is not a difference: it is never `removed` or `unresolved` again, and takes no part in replacement candidates. `republished` is `true` when upstream publishes it again, which needs judgement |
| `unresolved` | the corpus operation matches nothing upstream now **and** matched nothing in the previous baseline: corpus-authored, or not machine-matchable. Needs judgement |
| `deprecated` | still published, and upstream states a deprecation of the operation. `deprecation.date` and `datePassed` (against the as-of date) |
| `changed` | still published, and at least one non-error aspect differs from the corpus side in a way that did not already differ at the previous baseline: Microsoft changed it since |
| `divergent` | still published, differs from the corpus side, but upstream has not changed: the corpus already differed when it was written (an authoring choice or correction). Listed so it can be reviewed, never as a Microsoft change |
| `unchanged` | matched and no non-error aspect differs. Error-response differences are still recorded on the record as `errorDifferences` |

`changed` and `divergent` both mean that upstream differs from the corpus side. They are split so that a pass shows what Microsoft changed separately from what the corpus always did differently.

### How changes are dated

- With a previous baseline, a difference counts as a change only if it was absent between the corpus and the previous baseline's upstream record. A baseline written before subtypes and notices were recorded holds neither, so against such a baseline every subtype difference, and every notice upstream that the spec copy lacks, counts as a change. This happens once: the baseline recorded after that pass holds both.
- Learn has no history. When the previous baseline holds no record of the operation, a page whose `updated_at` is earlier than the operation's `last_updated` in `index.json` cannot have changed since the corpus was written, so its differences count as divergent. A page updated later is compared in full.
- Error responses are excluded from `changed`. On 2026-11-13 one shared error-model change (429 bodies gaining `parameters`) touched 711 Fabric operations. It is recorded per operation and summarised once.

## Reading the output

`comparison.json` (`document: upstream-refresh-comparison`):

- `asOf`;
- `inputs`: `corpus` (operations per plane), `sources` (commit or retrieval date and page digest per source), `previous` (the previous baseline's file name and its sources) and, when a drop was accepted, `acceptedDrops` (source, previous and current operation counts);
- `configuration`: for each source, the digest of its classification-relevant configuration, the previous baseline's digest for it (`previous`) and `matchesPrevious` (`null` when the previous baseline records none). When it is not `true`, a difference may come from the tool rather than from upstream;
- `summary`: counts per plane and class, plus `excluded`;
- `operations`: one record per corpus operation, in plane and id order: `class`, `source`, `key`, `matchedBy`, `releaseSwitch` (released-route matches only), `derivedFrom` (OneLake derived operations), `upstream` (operation id, method, path key, evidence and any `duplicates`), `differences`, `errorDifferences`, `upstreamChanges` (previous upstream against current upstream), `deprecation`, and, for unmatched records, `previouslyPublished`, `previousMatchedBy` and `previousEvidence`, and, for retired records, `replacedBy` and `republished`;
- `new`: unmatched upstream operations, with evidence, `preview`, `deprecated`, `previouslyPublished`, `onlyInVersion` (a Storage operation that exists only in a newer service version than the pinned one) and any `duplicates`;
- `excluded`: unmatched upstream operations that the source's `exclusions` list, with the same fields as `new` and the entry (`exclusion`: `basis`, `coveredBy`, `date`, `evidence`);
- `exclusionReview`: exclusions that may no longer apply: `missing` (upstream no longer publishes it), `matched` (a live corpus operation now matches it, listed in `corpus`) or `cover-not-live` (its `coveredBy` is not a live corpus operation);
- `replacements`: for every removed, deprecated or unresolved operation, machine candidates with reasons: a released twin at the same method and path, an operation named by the deprecation notice (Learn links only), or the same operation name without its beta or preview suffix at nearly the same path; plus `upstream` candidates that are published but not in the corpus;
- `notes`: for Storage, the pinned version and the newer stable versions available.

`comparison.md` presents the same content for reading: the inputs, with a line saying whether the tool configuration matches the previous baseline's and any accepted drop; the summary; one table per class except `unchanged`, with the exclusions to review and the excluded operations after `new`; the duplicate upstream keys, with the record compared and the others published at the same key; and the replacement candidates.

## What is automated and what needs judgement

Automated: fetching and pinning; checking the cache; reading every source; matching; signature and lifecycle differences; dating differences against the previous baseline or Learn's `updated_at`; replacement candidates; the baseline record.

Judgement, recorded in the pass's `decisions.json`:

- **Replacements.** Confirm or correct each candidate. For every removed or deprecated operation, record the replacing corpus `plane/id`s in `replacedBy`, or an empty list with the reason. When the successor is published but not yet in the corpus, list it under `successorsNotInCorpus`. The corpus stub that points an agent to the replacement can only name a corpus id, so the successor must be added first.
- **Unresolved operations.** Read their evidence cards. Decide whether they are retired, or are corpus-authored routes that were never published (fabric/674, power-bi/288).
- **OneLake applicability.** A Storage operation the corpus never admitted appears as `new` with `previouslyPublished: true`, unless `config.json` lists it under the source's `exclusions`. Whether OneLake supports it is decided by `onelake-api-parity.md` and by testing, not by this tool. Container and account writes are excluded there. Operations only in a newer Storage version (`onlyInVersion`) need a decision on whether OneLake accepts that `x-ms-version`. Once decided, an operation that needs no action is added to `exclusions` with its basis, date and evidence, so later passes list it under `excluded` instead of `new`; the report's "Exclusions to review" section lists any entry that no longer applies.
- **OneLake table endpoints.** The docs give endpoints in prose. Some use concrete example values (`.../tables/sales/additionalMetadata`) where a placeholder is meant, and one uses a host returned at run time (`<TableReadBaseUrl>`, mapped to the `{tableReadBaseUrl}` segment). Treat each as a candidate and read the page.
- **Whether a change matters.** A new optional response member is additive; a member that became required, a changed body, or a preview that went GA changes how the corpus describes the operation. A `notice` says what it concerns; read it.
- **"Still served".** Being published is taken as being served. Only a live call proves either.

## Recording a pass

A pass is complete when these exist together in the records folder:

1. `<records>/upstream-refresh/passes/<date>/comparison.json` and `comparison.md`: the tool's output, unedited.
2. `<records>/upstream-refresh/passes/<date>/decisions.json`: the judged replacements (`retirements[]`: `operation`, `class`, `replacedBy`, `basis`, plus `deprecation` and evidence, `lastPublished` or `successorsNotInCorpus`) and the findings on unresolved operations (`unresolved[]`).
3. `<records>/upstream-refresh/baseline/<date>.json`: what the pass compared against, for the next pass's `--previous`.
4. `<records>/upstream-refresh/findings/upstream-refresh-findings-<date>.md`: the short report (counts, full lists, what could not be determined, limits).

Corpus edits that follow from a pass, such as new operations, contract changes or retired-operation stubs (its `retire` action), are separate revisions made with `tools/update-operations`. They are not part of the pass. `update-operations plan` reads the pass's `comparison.json`, and finds the changes this tool cannot see (below the top level of a body or response) by generating each operation's contract from the current upstream.

## After an update

Once the corpus has been updated from a pass, record a pass of the updated corpus against the same cache, so the next comparison starts from it:

1. Run `compare` with the same cache and the same `--previous`, into `passes/<update date>/`. Only what the update deliberately left should remain: deprecated operations, divergent and unresolved ones (removed operations show as unresolved once the previous baseline also lacks them, until they are retired), retired stubs (class `retired`), and upstream operations not admitted.
2. Copy the decisions forward into that pass's `decisions.json`, naming by corpus id the successors that were added.
3. Record `baseline/<update date>.json` from the same cache. It describes the upstream commits the corpus now matches, so it is identical to the pass baseline when nothing was fetched in between. It is the next pass's `--previous`, and a cache fetched at its commits is the next update's `--base-cache`.

The update of 2026-11-14 is recorded this way in `<records>/upstream-refresh/passes/2026-11-14/` and `baseline/2026-11-14.json` (byte-identical to `baseline/2026-11-13.json`), with the report `findings/upstream-refresh-findings-2026-11-14.md`.

## Configuration

The refresh tool reads the following maintained files. Paths are relative to the repository root.

| File | Change here |
| --- | --- |
| `tools/upstream-refresh/config.json` | Sources, planes, release switches, Learn section names and page kinds, lifecycle patterns, fetch scheduling and comparison thresholds. |
| `tools/shared/corpus-layout/config.json` | Corpus index and contract locations and the annotation keys linking each spec operation to its corpus ID and plane. |
| `tools/shared/swagger/config.json` | Recognized Swagger methods and path sections, long-running annotations and discriminator key. The active refresh config's inline Swagger values cannot override this shared owner. |
| `tools/upstream-refresh/policy.json` | Document parsing, normalized parameter locations, matching and classification vocabulary, cache layout, operating limits and display settings. |
| `tools/upstream-refresh/commands.json` | CLI command and option names, usage and required or allowed options. |
| `tools/upstream-refresh/messages.json` and `report.json` in the same directory | CLI and validation diagnostics, recovery instructions, and Markdown report text and columns. |
| `tools/upstream-refresh/http-retry.config.json` | Retryable HTTP statuses. |

Each source fingerprint covers its upstream reader and the Swagger reader used for the corpus side of every comparison. Fetch-only exclusions act on source fields by membership. Reordering those exclusions, changing retry timing, or changing diagnostic display limits preserves the digest.

Older baselines with the shipped document marker still supply their saved records for matching and classification. A fingerprint from the earlier scheme can yield `matchesPrevious: false`; a missing fingerprint yields `null`. Recording a fresh baseline from the same verified cache under the current settings yields `true` on a subsequent comparison. A configuration mismatch does not trigger a fetch or relax cache verification. Existing baselines stay unchanged.

The main configuration includes these sections.

- `corpus` selects the shared layout file and the retirement-marker fields.
- `planes`: each plane folder and the `x-spotultra-plane` value its specs use;
- `release`: the release switches (`beta`, `preview`);
- `formats`: the shared Swagger definition and the Learn page kinds and section headings;
- `fetch`: retries, backoff and timeouts;
- `comparison`: `rulesVersion`, `errorStatus` and `maximumDropShare`;
- `sources[]`:
  - `id`, `plane`, `kind` (`git` or `learn`), `format` (`swagger`, `learn-markdown` or `endpoint-docs`), `match`, `compare`;
  - for git sources: `repository`, `ref`, `sparse`, `files` (a `glob`, or a `list` with a pinned `{version}`), `location` (evidence URL template);
  - for Learn: `toc`, `pageBase`, `requestIntervalMs`;
  - `derived` (OneLake donor operations) and `bases` (OneLake table doc base URLs);
  - `exclusions`: reviewed upstream operations that need no action, each with `basis`, `date` and `evidence` (see the tool's README);
- `lifecycle`: the deprecation, notice, preview, date and link patterns, and how much of a statement to keep.

When an upstream moves, change the configuration, not the modules. When the Storage service version is moved, change `files.version`. When a code change alters what the tool reports, bump `comparison.rulesVersion`, so that a comparison against an older baseline says its configuration differs.

The tool's files are listed under "Layout" in its [README](../tools/upstream-refresh/README.md).

## Limits

- Signatures compare top-level members only, plus, on Fabric, the members that discriminator subtypes add to a top-level body or response schema. A change nested deeper, a changed type or enum value, or a changed description is not detected by this tool; `update-operations plan` detects nested contract changes. A deprecation stated only in a definition is not detected either (for example the Spark `properties` dictionary in the Fabric environment definitions).
- Path placeholders are blanked for matching, so a renamed path parameter shows as a parameter difference, not a path change.
- Learn Markdown is parsed from its tables. A page whose layout changes can parse wrongly; differences of `---`, or response members that look like a definition's own fields, point to that. A page of a kind the configuration does not recognise stops the fetch and the comparison, and an operation page with no request line or no response status stops the comparison, rather than being read as an empty operation.
- Power BI changes are dated by `updated_at`, which Microsoft also bumps for edits that change nothing in the API. A page updated after the corpus but unchanged in its API produces no difference, so this costs nothing.
- OneLake applicability, the table-API docs and "still served" need judgement, as above.
