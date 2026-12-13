# 5 Finger Systems

Five n8n systems for personal assistance, email, invoices, social content, and calls. Each system has several workflows with separate jobs. The repository includes their workflow graphs, a guide to reconnecting them, and five small demos for trying the core ideas with sample data.

| System | Workflows | How the pieces fit |
| --- | ---: | --- |
| [1 · Personal Assistant](systems/01-personal-assistant) | 5 | A Slack controller routes tasks to specialists for email, calendar, contacts, and content. |
| [2 · Email](systems/02-email) | 7 | A Slack controller coordinates separate engines for outreach drafts, provider sending, follow-ups, inbound events, knowledge indexing, and source-backed replies. |
| [3 · Invoice](systems/03-invoice) | 4 | A controller delegates invoice preparation, invoice intake, and status tracking. |
| [4 · Social Content](systems/04-social) | 4 | A controller coordinates copywriting, image generation, and a scheduling queue. |
| [5 · Calls](systems/05-calls) | 5 | A controller coordinates outbound call requests, inbound logging, and confirmations. A separate webhook accepts provider events. |
| [Shared error handler](systems/shared) | 1 | An optional workflow for reporting failures across the five systems. |

## Start with a demo

Open the [demo guide](demos/README.md) for five manual examples that run on synthetic data. Each demo uses n8n built-in nodes and needs no provider credentials. The demos were imported and executed on n8n 2.32.0. Run `node demos/verify.cjs` with Node.js 22 or later to check their local transformations.

## Set up one system

1. Pick a system and read [setup.md](setup.md) for its dependencies and test cases.
2. Download the JSON files from the system folder. In n8n, select **Import from File** in the workflow menu. Import specialists and engines before the controller. [n8n import guide](https://docs.n8n.io/workflows/export-import/)
3. Keep the connected workflows unpublished while configuring them. The reference exports come with their trigger nodes disabled and omit instance-specific bindings. Reselect workflow links listed in [wiring.md](wiring.md) and replace the placeholder endpoints and resource selectors.
4. Set up credentials in n8n, create the required test resources, and test the child workflows using synthetic input. Add an approval step before any actual send, publication, calendar or record update, invoice issuance, or call.

The full exports are reference implementations with real integration nodes. Provider credentials, databases, resource IDs, model access, and external actions require validation on your instance before use.

[MIT License](LICENSE)
