# SpotUltra corpus security policy

## Reporting a vulnerability

Use [GitHub's private vulnerability report form](https://github.com/JoshPitzer/spotultra-corpus/security/advisories/new) for suspected vulnerabilities. Do not disclose credentials, tenant data, exploit details, or unpatched vulnerabilities in public issues or pull requests.

The corpus is data that SpotUltra MCP installs and SpotUltra CLI builds into its package. Report content that could cause an unsafe or unintended call, such as an operation contract, value source or execution identity that sends data, credentials or permissions somewhere the operation does not, or a CLI resource that gives an assistant unsafe instructions.

Include the corpus version or commit, the affected files or operations (for example `fabric/16`), the MCP or CLI version that read them, expected and observed behavior, potential impact, and reproduction steps using synthetic data.

Remove passwords, access and refresh tokens, application secrets, private keys, connection strings, account and tenant identifiers, private URLs, and customer data from attachments and logs. Share the minimum information needed to reproduce the issue. If a credential may have been exposed, revoke or rotate it through its issuer; removing it from a report or Git commit does not invalidate it.

Private vulnerability reporting is enabled for this repository. If the form is unavailable, use an existing private contact with the maintainer if you have one. Do not substitute a public issue containing sensitive details.

## Verify a source snapshot

Changes reach `main` only through a pull request that is up to date with it and has passed both Node checks. After each merge, the [check workflow](https://github.com/JoshPitzer/spotultra-corpus/actions/workflows/check.yml) archives the full Git commit and signs its digest. Download and extract the `signed-corpus-<commit>` workflow artifact while it is retained. Set `COMMIT` to the full commit ID shown on the run and verify the archive alongside its bundle with a current GitHub CLI.

```sh
gh attestation verify "spotultra-corpus-$COMMIT.tar.gz" --bundle provenance.intoto.jsonl \
  --repo JoshPitzer/spotultra-corpus \
  --signer-workflow JoshPitzer/spotultra-corpus/.github/workflows/check.yml \
  --source-ref refs/heads/main --source-digest "$COMMIT" --deny-self-hosted-runners
```

The signature covers this archive. GitHub's automatic source downloads can have different bytes. The MCP installs the npm package, not this archive. npm checks the package's integrity when it is installed, and each release on GitHub carries the package with its own signed `provenance.intoto.jsonl`.

## Corrections

A correction is published as a new version of the npm package and reaches each installation at its next corpus update. The [changelog](CHANGELOG.md) records it. A correction to a CLI resource reaches users in the next CLI release. There is no guaranteed response deadline during the public beta.

## Related components

For an issue in the program that reads the corpus, use the [SpotUltra MCP security policy](https://github.com/JoshPitzer/spotultra-mcp/blob/main/SECURITY.md) or the [SpotUltra CLI security policy](https://github.com/JoshPitzer/spotultra-cli/blob/main/SECURITY.md). For an issue spanning components, file one private report and identify each; avoid copying sensitive details into public trackers.
