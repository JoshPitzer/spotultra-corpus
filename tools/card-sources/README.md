# card-sources

Finds text in the prose cards that is quoted from, or presented as the wording of, a Microsoft Learn REST reference page. It works out whether the same words are in an openly licensed source, re-attributes the passages that are, and checks that no card attributes quoted text to a reference page.

The reference pages (`learn.microsoft.com/rest/api/…`) have no open licence (see [NOTICE](../../NOTICE)). The open sources are:

- each operation's spec copy under `tools/sources/authoring/` (MIT);
- the Microsoft Fabric documentation repository, `MicrosoftDocs/fabric-docs`, at the commit `config.json` pins (CC BY 4.0).

The sourcing rule the cards follow is in [docs/formats/cards.md](../../docs/formats/cards.md).

## Running

Node.js 18 or later, no packages to install. From the repository root:

```bash
node tools/card-sources/cli.mjs check
```

```bash
node tools/card-sources/cli.mjs measure --docs <fabric-docs> --reference <pages.json> --detail
```

```bash
node tools/card-sources/cli.mjs attribute --operations all --docs <fabric-docs> --reference <pages.json>
```

```bash
node tools/card-sources/cli.mjs reference --out <pages.json>
```

| command | does | writes |
| --- | --- | --- |
| `check` | the durable rules below; exit 1 when any fails | nothing |
| `measure` | finds and classifies every passage, and prints counts (`--detail` adds every passage that needs an action) | nothing |
| `attribute` | moves the passages found verbatim in an open source out from under the reference page that claimed them | evidence cards of the operations named by `--operations` (`all`, or `fabric/1,power-bi/92,…`); it refuses to run on a working tree with uncommitted changes |
| `reference` | fetches every reference page the cards cite, by its public URL, and keeps the plain text of its main content | the file named by `--out`, which must be outside the repository |

Every command prints one JSON report to standard output. Two runs over the same input print the same bytes. Exit status: `0` on success, `1` when `check` finds a failure, `2` on a usage error or an unreadable input (the message goes to standard error).

`--corpus <dir>` points at another directory laid out like the repository root, such as a scratch copy. Without it, the corpus is the repository root.

### Inputs held outside the repository

`measure` and `attribute` compare against two inputs that are never committed:

- `--docs <dir>`: a checkout of `https://github.com/MicrosoftDocs/fabric-docs` at the commit in `config.json` (`documentation.commit`). Only its Markdown is read, so a sparse checkout is enough:

  ```bash
  git clone --filter=blob:none --no-checkout --sparse https://github.com/MicrosoftDocs/fabric-docs <dir>
  ```

  ```bash
  git -C <dir> sparse-checkout set --no-cone '/docs/**/*.md'
  ```

  ```bash
  git -C <dir> checkout 117562257ca0b91d0b8002314ea1e0288c9b85b9
  ```

- `--reference <file>`: the reference pages as plain text, written by the `reference` command. They are used only to tell a line that reproduces a page's wording from one written in the card's own words. Without the file, `measure` reports every unquoted line under a reference heading for review, and `attribute` moves no line whose wording it cannot place.

## What it finds

Each card body is read as logical units: a line, a list item, or a run of lines that holds one quotation across a line break. Each unit carries its `##` section and `###` heading. A unit is attributed to:

- a **reference** page when it names a `learn.microsoft.com/rest/api/…` URL, or sits under `## Documentation sources` beneath a heading that is one;
- a **documentation** page when it does the same with a `learn.microsoft.com/…/fabric/…` page or a `fabric-docs` file;
- a **spec** when it sits under a `` ### `tools/sources/authoring/….json` (spec record) `` heading;
- nothing, otherwise.

Its passages are:

| kind | what |
| --- | --- |
| `quote` | text between straight or curly double quotes, outside inline code, of at least `quote_min_words` words |
| `code` | a fenced code block |
| `statement` | the unquoted text of a unit attributed to a reference page by its heading |
| `prose` | the unquoted text of any other unit not attributed to a source |
| `authority` | each `execution-identity.json` `authority[].statement` |

Words are compared, not characters. Link targets and HTML tags are dropped, and case is ignored. Statements and prose also drop inline code and URLs, which are facts rather than wording.

A passage is found:

- in the **spec** when its words occur in one string of the spec copy, or sentence by sentence across several. The operation's own `paths` entry is preferred. The locator is a JSON path such as `paths["/v1/capacities"]["get"].summary`.
- in the **documentation** when its words occur in the file that the page it cites is published from, or, for a passage of at least `documentation_min_tokens` words, in any file.
- in the **reference** page when it shares a run of `shared_run_tokens` words with the page it cites that the spec does not also hold. Prose is compared with every page.

Otherwise it is **unfound**, or **unchecked** when the page it cites could not be fetched.

The action each passage needs:

| action | when |
| --- | --- |
| `attribute-spec` | attributed to a reference or documentation page, and found in the spec |
| `attribute-documentation` | attributed to a reference page, or to a documentation page by its published address, and found in the documentation |
| `rewrite` | a quote or code attributed to a reference page and found in neither open source; a statement or prose sharing wording with a reference page only |
| `review` | a statement under a page that could not be fetched, or a quote attributed to a documentation page and not found in it |
| `unverified-spec-quote` | a quote under a spec-record heading that the spec does not hold |
| `unverified-authority` | an authority statement not found in the spec or documentation it cites |
| `none` | everything else, such as a statement in the card's own words |

## What `attribute` writes

`attribute` handles only units under `## Documentation sources` whose passages, other than labels and own words, are all found in one open source:

- **Spec:** the unit moves under `` ### `{spec}` (spec record) ``, at the top of the section. Each quote, or a whole verbatim line, gets its locators in parentheses: `` "…" (`paths["/v1/capacities"]["get"].summary`) ``.
- **Documentation:** the unit moves under `### https://github.com/MicrosoftDocs/fabric-docs/blob/{commit}/{file}`.

A reference heading left with nothing under it keeps its link and the line `reference_note`. A documentation-page heading whose text all moved to its own source file is removed. Units with a code block, or with any passage needing a rewrite or review, are left in place. Running it again on its own result writes nothing.

## The checks

| check | code | when |
| --- | --- | --- |
| `reference-quotes` | `reference_quote` | a quote or code block is attributed to a reference page |
| `reference-ids` | `reference_sample_id` | a unit attributed to a reference page holds a GUID other than the all-zero one: an id from a sample, which is described by its shape instead (`sample_id`) |
| `spec-quotes` | `spec_quote_missing` | a quote under a spec-record heading is not in that spec |
| | `spec_locator_unknown` | a locator after a quote names no string of that spec |
| | `spec_locator_mismatch` | a quote is not in the strings its locators name |
| `authority-statements` | `authority_statement_missing` | an `authority[].statement` is not in the spec its `source` names |
| `ruling-quotes` | `reference_quote` | an `evidence`, `reason` or `result_reason` of a rulings file (`rulings.files`) quotes text in a passage that cites a reference page; the line is the place in the file |

Documentation-sourced authority statements are not checked here, because the documentation is not held in the repository.

## Retired operations

A retired operation keeps all six cards, reduced to the retirement statement ([docs/formats/cards.md](../../docs/formats/cards.md)), and its `execution-identity.json`. They are read and checked like any other: the authority statements still occur in the kept spec copy, and the `## Retirement` section of `evidence.md` states its facts in the card's own words with no quotation and no reference-page heading, so `check` passes, `measure` finds nothing that needs an action, and `attribute`, which handles only `## Documentation sources`, leaves the card alone. `test/retired.test.mjs` holds such a card.

## Configuration

`config.json` holds every expectation:

- the planes, cards and file names;
- the patterns that recognise reference, documentation and spec sources, URLs, list items, ellipses, sentence breaks and locators;
- the quotation marks and minimum quote length;
- the shared-run length and the documentation threshold;
- the pinned documentation commit, its URL form and its page-to-file patterns;
- the GUID pattern and the ids that are not sample ids;
- the headings, note and locator format written by `attribute`;
- the rulings files and the fields of their rows that `ruling-quotes` reads;
- normalisation, fetching and HTML extraction.

Change the configuration, not the modules.

## Layout

```
cli.mjs                 entry point: arguments, run, print, exit status
config.json             expectations
src/arguments.mjs       options
src/config.mjs          loads config.json and compiles its patterns
src/context.mjs         spec cache and per-operation context
src/commands/           one module per command, and run.mjs dispatching to them
src/corpus/             operations, cards, operation selection, clean-tree guard
src/passages/           logical units, quotes, attribution, passages, classification, actions
src/sources/            spec copies, documentation, reference pages, word windows, locators
src/text/               words, fragments, sentences, hashing
src/rewrite/            planning, annotating and rewriting a Documentation sources section
src/reference/          the cited URLs, fetching, HTML to text
src/checks/             one module per check, the registry, the failure shape
src/report.mjs          measurement counts
test/                   node:test suites; test/support builds a small corpus in a temporary directory
```

## Tests

```bash
node --test tools/card-sources/
```

The tests run offline. Each builds a small corpus, documentation tree and reference file in the system temporary directory (`test/support/fixture.mjs`), and removes it afterwards. Fetching is tested with a stub. Each behaviour has a passing case and a failing case.
