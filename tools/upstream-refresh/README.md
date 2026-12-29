# upstream-refresh

Compares the corpus with the API surface Microsoft publishes and classifies every corpus operation as `removed`, `retired`, `deprecated`, `changed`, `divergent`, `unresolved` or `unchanged`, and every unmatched upstream operation as `new`, unless the source's reviewed `exclusions` list it. The process around it (when to run a pass, how to judge and record it) is in [docs/upstream-refresh.md](../../docs/upstream-refresh.md). This file describes the tool itself.

The tool never writes into the repository. Comparisons and baselines are records of a run and are written outside it; paths are compared after resolving symbolic links and letter case, so a link or a differently cased path into the repository is refused as well.

## Commands

Run from the repository root. Node.js 18 or later and `git` on the path; no packages.

```bash
node tools/upstream-refresh/refresh.mjs fetch    --cache <dir> [--source <id>]... [--ref <id>=<ref>]...
node tools/upstream-refresh/refresh.mjs compare  --cache <dir> [--previous <baseline.json>] [--out <result.json>] [--markdown <report.md>] [--as-of <YYYY-MM-DD>] [--accept-drop <id>]...
node tools/upstream-refresh/refresh.mjs baseline --cache <dir> --out <baseline.json> [--source <id>]...
```

Each command accepts only its own options and names a missing required option.

- **fetch** downloads every source (or each `--source`) into the cache and records it in the cache manifest. The pages behind the item definitions (`item-definition-pages`) are read with them, or alone when `--source` names them. Git sources are fetched at their configured ref, or at `--ref <id>=<ref>` (a branch, tag or commit; refs that could be read as an option or are not valid ref names are refused, and the ref is passed after `--`). The only command that uses the network.
- **compare** verifies the cache, reads the corpus and every source, and writes the comparison (`--out`, JSON) and its report (`--markdown`, or standard output). `--previous` must be a baseline document; baselines written by earlier versions load. `--as-of` must be a calendar date; by default it is the latest commit or retrieval date among the inputs. If a source has lost more than `comparison.maximumDropShare` of its operations since `--previous`, compare stops, because that pattern almost always means a broken input; `--accept-drop <id>` lets it continue for that source and the result records the accepted drop.
- **baseline** verifies the cache and records every source's operations and the digests of the pages, for the next pass's `--previous`.

## The cache

The cache directory must lie outside the repository.

```
<cache>/manifest.json            one entry per fetched source
<cache>/<source id>/             a git clone, or the Learn table of contents and pages
<cache>/.<source id>.partial/    a Learn download in progress
<cache>/.<source id>.replaced/   the previous Learn download while it is being replaced
```

- **Git sources** are blobless clones (sparse where `config.json` says so). Every git call runs without prompting for credentials and stops after `fetch.gitTimeoutMs`. An existing clone is reused only if its origin is the configured repository; its sparse set is brought in line with the configuration and the fetched commit is checked out with `--force`. The manifest records the repository, ref, commit and commit date.
- **Learn** is downloaded into `.<id>.partial/` and replaces the source directory only when every page has arrived and is a recognised page, so a failed fetch leaves the previous pages and manifest entry untouched. Table-of-contents hrefs with a scheme, a host, an absolute path, a backslash, a query, a fragment or an empty, `.` or `..` segment are refused, and every page URL must stay under `pageBase`. Requests are retried on network errors and the statuses selected in [http-retry.config.json](http-retry.config.json) up to `fetch.retries` attempts with exponential backoff from `fetch.backoffMs`, each limited to `fetch.requestTimeoutMs`. The manifest records the retrieval date and every page's SHA-256.

- **Pages behind the item definitions** are not kept. The manifest's `pages` holds the retrieval date and, for each page, the SHA-256 of its text, the status that says it is missing, the reason it could not be read, or that it is read by hand.

Before `compare` and `baseline` read a source they verify it, and refuse with a reason and "fetch again" when:

- a git checkout is not at the recorded commit, has another origin or sparse set than configured, or its working tree differs from that commit in any path (modified, deleted, untracked or ignored);
- the Learn table of contents does not list exactly the recorded pages, or a page is missing or no longer matches its recorded digest;
- a Learn page is neither an operation page nor a page kind listed in `formats.learn-markdown.pageKinds.other` (an HTML error page served with status 200 is one), or an operation page has no request line or no response status;
- a source's `files.glob` matches nothing, a pinned file is missing, or a source yields no operations at all.

## Matching and classes

Matching modes, the classes and how changes are dated are described in [docs/upstream-refresh.md](../../docs/upstream-refresh.md). Points of detail:

- **Released route.** For `path-with-query` sources, a corpus operation that finds no exact key is matched to an upstream operation at the same method, path and other query values when exactly one of the two carries a release switch set to false (`beta=false` or `preview=false`, from `release.switches`). This works in both directions: the switch dropped upstream, or added upstream. Such a record has `matchedBy: "released-route"` and `releaseSwitch: { corpus, upstream }`. If two upstream operations qualify, the first in code-unit key order is used. The same rule finds the previous baseline's record, so a removed operation that was matched this way is `removed`, not `unresolved`.
- **Deprecation.** Only an operation-level statement (`lifecycle.deprecationPatterns`) or upstream's `deprecated: true` makes an operation `deprecated`. A "Deprecation Notice" heading without such a statement (`lifecycle.noticePatterns`) may concern a property or a default, so it becomes `lifecycle.notice` and is compared as the `notice` aspect: it is reported as `changed` when it appeared since the previous baseline and as `divergent` when it was already there, never as a deprecation.
- **Retired.** A corpus operation whose `index.json` entry carries the marker named by `retirement.key` in `tools/shared/retirement/config.json` is classed `retired` whatever upstream holds, with `replacedBy` (the `<plane>/<id>`s of the marker's `retirement.fields.replaced_by` entries, by `retirement.replacement_fields.operation`) and `republished`. It is never `removed` or `unresolved`, it has no `differences`, it is no replacement candidate and gets none, and it does not count as a difference in the summary. It is still matched: when upstream publishes it again, `republished` is `true`, its upstream record is shown and that record is not listed as `new`, so the report shows it for review. `comparison.rulesVersion` 3 records this class.
- **Exclusions.** A source's `exclusions` list upstream operations that need no action: ones OneLake does not serve, or that the corpus already covers under another operation id or path. Each entry names the operation (`operationId` for `operation-id` sources; `method` and the published `path` for the others, keyed as the source matches them), a `basis` (`covered-by`, with `coveredBy` naming the covering corpus `<plane>/<id>`; `live-rejected` or `live-ignored`, from a live call; `parity-page`, from Microsoft's OneLake parity page), the `date` the basis was established and a one-sentence `evidence`. An unmatched upstream operation that an entry names is not `new`: it is listed under `excluded` with its entry and counted in the summary's `excluded` column. An entry is listed under `exclusionReview` when upstream no longer publishes it (`missing`), when a live corpus operation now matches it (`matched`), or when its `coveredBy` is not a live corpus operation (`cover-not-live`). Validation refuses unknown keys, a missing identity, basis, date or evidence, `coveredBy` without basis `covered-by` (or the reverse), and two entries with the same key. `comparison.rulesVersion` 4 records exclusions.
- **Duplicates.** When two upstream records share a key, the first (in file and pointer order, or table-of-contents order) is compared and the others are kept as `duplicates` evidence in the baseline, on the comparison record and in the report's "Duplicate upstream keys" section.
- **Configuration digest.** Each source's classification-relevant configuration (everything that affects reading or classifying it, plus `comparison.rulesVersion`, but not its ref or request interval) is digested. Its `exclusions` are digested as the set of excluded keys with their `basis` and `coveredBy`; rewording an `evidence`, changing a `date` or reordering the entries keeps the digest. The baseline records the digests, and the comparison states for each source whether its digest matches the previous baseline's. When it does not, or the previous baseline has none, differences may come from the tool rather than from upstream. Bump `comparison.rulesVersion` whenever a code change alters what the tool reports.
- **Order.** Every sort uses code-unit order (numeric ids numerically), never the locale, so the output is the same on every machine.

## What "changed" can and cannot see

The corpus side of every comparison is the authoring spec operation that `index.json` cites (the one carrying `corpus.annotations.id` and `corpus.annotations.plane`), plus any path, query or header input from the operation contract that the spec lacks. The contract's own body and response members are not read. A change made to a contract without the same change in its authoring spec is therefore not seen, and `changed` and `divergent` describe differences from that spec copy.

Members are compared at the top level of a body or response. When that top-level schema declares a `discriminator`, the members each subtype adds are compared too (aspect `subtypes`, entries `<discriminator value>.<member>`, the value taken from the shared Swagger discriminator key or else the definition name without its namespace prefix). Subtypes are found among the definitions of the file that declares the base schema and of the operation's own file. Not seen: subtypes declared in other files, discriminators on nested members, a discriminator inherited through `allOf`, and subtypes of subtypes. Only sources that list `subtypes` in `compare` compare them (Fabric). A previous baseline written before subtypes were recorded cannot date a subtype difference, so such a difference is reported as `changed` until a baseline that records subtypes exists.

## Configuration

The refresh tool reads the following maintained files. Paths are relative to the repository root.

| File | Change here |
| --- | --- |
| `tools/upstream-refresh/config.json` | Sources, release switches, Learn section names and page kinds, lifecycle patterns, fetch scheduling and comparison thresholds. |
| `tools/shared/corpus-layout/config.json` | The planes, corpus index and contract locations and the annotation keys linking each spec operation to its corpus ID and plane. |
| `tools/shared/swagger/config.json` | Recognized Swagger methods and path sections, long-running annotations and discriminator key. The active refresh config's inline Swagger values cannot override this shared owner. |
| `tools/upstream-refresh/policy.json` | Document parsing, normalized parameter locations, matching and classification vocabulary, cache layout, operating limits and display settings. |
| `tools/upstream-refresh/commands.json` | CLI command and option names, usage and required or allowed options. |
| `tools/upstream-refresh/messages.json` and `report.json` in the same directory | CLI and validation diagnostics, recovery instructions, and Markdown report text and columns. |
| `tools/upstream-refresh/http-retry.config.json` | Retryable HTTP statuses. |

Each source fingerprint covers its upstream reader and the Swagger reader used for the corpus side of every comparison. Fetch-only exclusions act on source fields by membership. Reordering those exclusions, changing retry timing, or changing diagnostic display limits preserves the digest.

Older baselines with the shipped document marker still supply their saved records for matching and classification. A fingerprint from the earlier scheme can yield `matchesPrevious: false`; a missing fingerprint yields `null`. Recording a fresh baseline from the same verified cache under the current settings yields `true` on a subsequent comparison. A configuration mismatch does not trigger a fetch or relax cache verification. Existing baselines stay unchanged.

The main configuration includes these sections.

- `corpus` selects the shared layout file and the shared retirement file, which holds the retirement-marker fields.
- `release.switches`: the release-switch vocabulary (`beta`, `preview`), used for released-route matching, variants, operation-id suffixes and, through `{release}`, in the lifecycle patterns;
- `formats.swagger`: enables the shared Swagger definition;
- `formats.learn-markdown`: recognised page kinds and the section headings read from operation pages;
- `fetch`: retries, backoff, request timeout, git timeout;
- `comparison`: `rulesVersion`, the status from which responses count as errors, and `maximumDropShare`;
- `pages`: the pages behind the item definitions: the `id` that `--source` takes, the names of the fields of `items/index.json`, the pause between requests, and `readings`. The first reading whose `match` fits a page's address says how it is read: `accept`, the media type asked for; `drop`, a part of the text that is left out of the comparison and must be there; `address`, where the text is, made from `match`; or `byHand`;
- `sources[]`: one entry per upstream, as described in docs/upstream-refresh.md; `compare` lists the aspects compared (`method`, `parameters`, `body`, `responses`, `subtypes`, `longRunning`, `preview`, `notice`); `exclusions` lists the reviewed upstream operations that are not reported as `new` (see "Exclusions" above; the bases and the review reasons are in `policy.json` → `exclusion`);
- `lifecycle`: deprecation, notice, preview, date and link patterns, and how much of a statement to keep.

## Tests

```bash
node --test tools/upstream-refresh/test/
```

They run offline. Fetch tests clone from a bare repository created in a temporary directory and download from an HTTP server on 127.0.0.1 started by the test (`test/local-server.mjs`); git tests use an empty git configuration. The locale test runs the comparison in child processes under two locales.

## Layout

```
refresh.mjs                entry point
lib/cli.mjs                argument parsing and dispatch
lib/commands/              fetch, compare, baseline, and argument validation
lib/config.mjs, config/    loading, validation, pattern compilation, configuration digest
lib/cache/                 cache layout, manifest, table of contents, git state, verification
lib/fetch/                 git, Learn and page fetching, HTTP retry, manifest writing
lib/upstream/              swagger, Learn and docs readers, signatures, subtypes, lifecycle, loaders
lib/corpus/                corpus operations from the cited specs and contracts, and the pages of the item index
lib/compare/               keys, matching, differences, classes, exclusions, replacements, drop guard, pages
lib/output/                result, Markdown report, baseline, input summaries
lib/vocabulary.mjs         class names and match labels shared by compare/ and output/
lib/files.mjs, glob.mjs, json.mjs, digest.mjs, order.mjs, paths.mjs, locations.mjs, git.mjs
test/                      node:test suites, fixtures and fixture builders
```

`lib/fetch/git.mjs` (`gitState`) and `lib/fetch/manifest.mjs` (`requireSource`) also export functions that live in `cache/`, because `tools/update-operations` imports them from those paths.
