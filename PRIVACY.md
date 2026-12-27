# SpotUltra Corpus Privacy Policy

Last updated: December 26, 2026

This Privacy Policy explains how information is handled when you access the SpotUltra corpus, use its resources with an AI agent, or execute the tools and profiling assets it contains.

Accessing the repository does not give the project maintainer access to your Microsoft tenant, source data or profiling results. The maintainer does not collect, host or manage the data processed when you use these resources in your own environment.

## Repository access and public contributions

GitHub processes repository visits, downloads, account activity and contributions under its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement). npm processes downloads of the `spotultra-corpus` package under its own policies.

Issues, pull requests, comments and commits are public, including the information you submit and associated GitHub or commit-author information. Public content may be copied or forked. Do not submit credentials, tenant or customer data, or private diagnostic output. The repository's [contribution rules](CONTRIBUTING.md) explain what belongs in public contributions.

## Information processed when resources are used

The corpus supplies API reference material, operation definitions, templates, configuration, maintenance tools and executable profiling assets. Downloading reference material does not itself run those assets. When executed, tools and profiling assets process information needed for the work you request in the environment where they run.

Profiling can read source metadata and data through configured Microsoft connections or shortcuts. Its results can include object and column names, file paths, connection details, counts, statistics, relationships and actual source values. Profiles and diagnostics can therefore contain business or personal information.

Executable assets can write profiles, requests, results, errors and operation state to the configured Fabric lakehouse or other working storage. Microsoft and connected source services process this information under their policies and your organization's arrangements.

For the consuming software's authentication, local files and service communication, see the [SpotUltra MCP Privacy Policy](https://github.com/JoshPitzer/spotultra-mcp/blob/main/PRIVACY.md) and [SpotUltra CLI Privacy Policy](https://github.com/JoshPitzer/spotultra-cli/blob/main/PRIVACY.md).

## AI agents and their providers

Your AI agent and its provider may receive and retain prompts, conversation history, tool requests and results, resource information, query output, file contents, images and diagnostics made available during your work. What is shared depends on the agent's permissions, the features you use, your account settings and your organization's agreement. Running SpotUltra locally does not determine where your AI provider processes or stores that information.

Review the terms, privacy policy, data-use and training settings, and retention controls that apply to your chosen AI product. Provider references include [OpenAI's terms and privacy policies](https://openai.com/policies/) and [Anthropic's terms and privacy policies](https://www.anthropic.com/legal).

For enterprise requirements, evaluate **Zero Data Retention (ZDR)** or equivalent enterprise retention controls with your AI provider. Confirm eligibility and coverage for the specific agent, account, authentication method and features your organization uses. An arrangement for an underlying API does not automatically cover every agent product. See [OpenAI's API data controls](https://developers.openai.com/api/docs/guides/your-data) and [Claude Code's ZDR documentation](https://code.claude.com/docs/en/zero-data-retention).

Your AI provider controls its retention arrangements. SpotUltra does not enable or guarantee ZDR, and provider ZDR does not erase your local files or data retained by Microsoft or other services.

## Retention and your choices

You and your organization control access to the environments in which these resources execute. Generated profiles, source replies, run records and results can remain there after execution, including versioned copies. Removing a downloaded corpus or local project does not remove outputs already created in Microsoft services or copies retained by an AI provider.

Review and remove local and cloud outputs through the applicable software and service controls. Account for organizational retention, synchronized copies, backups and source-control history. GitHub and other service providers retain their own records under their terms and settings.
