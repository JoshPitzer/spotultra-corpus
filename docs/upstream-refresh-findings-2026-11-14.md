# Upstream refresh findings, 2026-11-14

The comparison of the corpus as updated on 2026-11-14 (1,221 operations: Fabric 849, Power BI 290, OneLake 82) against the same upstream sources as the pass of 2026-11-13. Its purpose is to show what the update left, so the next pass starts from it. Record: `tools/upstream-refresh/passes/2026-11-14/` (`comparison.json`, `comparison.md`, `decisions.json`); baseline `tools/upstream-refresh/baseline/2026-11-14.json`, identical to `2026-11-13.json` because the sources are at the same commits: `microsoft/fabric-rest-api-specs` `3f8600f9`, the Power BI Learn reference retrieved 2026-11-14, `Azure/azure-rest-api-specs` `f7bbc237` (service version `2026-06-06`) and `MicrosoftDocs/fabric-docs` `3ae7afc7`.

## Counts

| plane | new | removed | deprecated | changed | divergent | unresolved | unchanged |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Fabric | 0 | 0 | 8 | 0 | 22 | 14 | 805 |
| Power BI | 0 | 0 | 4 | 0 | 7 | 1 | 278 |
| OneLake | 46 | 0 | 0 | 0 | 55 | 2 | 25 |

Nothing is `changed` or `new` on Fabric or Power BI: every upstream change and new operation of the previous pass is in the corpus.

## What remains, and why

- **Fabric unresolved, 14**: the 13 operations Microsoft no longer publishes (`fabric/60`, `61`, `64`, `65`, `165`, `166`, `345`, `346`, `453`, `454`, `455`, `659`, `660`), now unresolved rather than removed because the previous baseline also lacks them, and `fabric/674`, a route never published. They stay until the retirement stub format exists; every replacement in `decisions.json` now exists in the corpus.
- **Deprecated, 12**: the 8 Environment betas (retirement March 31, 2027) and 4 Power BI operations, marked in their cards.
- **Divergent**: Fabric 22, Power BI 7, OneLake 55. The corpus differs from upstream by its own authoring choices (OneLake's path parameters and omitted headers, Power BI required marks, Fabric spec copies authored from preview variants or with requirements Microsoft does not state, such as `fabric/542`'s `definition`). The update kept them.
- **OneLake new, 46**: the 41 Azure Storage operations not admitted, with the reasons in `CHANGELOG.md`; the table read API (`read`, `readStream`), not representable with a fixed contract host; and the additional table metadata endpoints, which the docs show with example table names (`dbo/sales`, `dbo/sales_shortcut`) and so cannot be matched to `onelake/81` and `82`, which are those endpoints.
- **OneLake unresolved, 2**: `onelake/81` and `82`, for the reason above. They are published.
- **Power BI unresolved, 1**: `power-bi/288`, as before.

## Not determined

As in the previous pass: whether anything is still served, Power BI history, and OneLake's acceptance of Storage operations it documents only generally (`PageBlob_Resize`, `PageBlob_SetSequenceNumber`).
