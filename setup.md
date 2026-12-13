# Setup and staging

Each system can be configured separately. Slack controllers and specialist agents use the n8n AI nodes and a configurable OpenRouter chat model. Start with test channels and sample records. Use the n8n credential store and select credentials again on your instance.

| System | Resources to configure | First staging check |
| --- | --- | --- |
| Personal Assistant | Slack, OpenRouter, Gmail, Google Calendar, Postgres contacts, and a research endpoint for the content specialist. | Test a calendar lookup and email draft with test accounts. Confirm write tools require review of the actual event or message. |
| Email | Slack, OpenRouter, Postgres lead state, an email provider, Google Drive knowledge sources, and Supabase vector storage with OpenAI embeddings. | Verify the draft and lead status on test data. Simulate a reply, bounce, and opt-out before exercising the sending path. Inspect SQL nodes and build the expected schema in a test database. |
| Invoice | Slack, OpenRouter, Gmail, and Google Sheets for incoming and outgoing invoice records. | Check draft amounts and the invoice reference with synthetic line items. Keep sending behind approval and verify duplicate handling. |
| Social Content | Slack, OpenRouter, a Google Sheets content queue, and an image provider endpoint. | Generate draft copy and queue a draft. Verify the exact copy, asset, destination, and time before wiring a publisher. |
| Calls | Slack, OpenRouter, Google Sheets, Google Calendar, and a voice provider for outbound calls and inbound events. | Route a synthetic inbound event and inspect its record. Confirm callback permission and review the destination and purpose before using a number. |

## Reconnect the workflows

Import each folder into an unpublished staging project. Follow [the workflow links](wiring.md) to reconnect child references. In each specialist, confirm the expected input fields and data types in its sub-workflow trigger. Review resource selectors throughout the graph, including spreadsheets and tabs, database schemas and tables, calendars, Slack channels, and storage folders.

Configure provider request URLs and authentication in each HTTP node using the provider’s documentation. Configure inbound webhook authentication and verify that valid events route while unauthorized events fail. Configure the shared error handler in each workflow's settings after importing it. Use a test-only channel for alerts during staging.

Before publishing a workflow, inspect the actual parameters for each action and add an approval step. Verify that rejection stops the action, that changing an approved draft requires a new review, and that a retry cannot repeat a send, invoice, post, or call that already succeeded. Keep separate records for input, approval, and the provider result.
