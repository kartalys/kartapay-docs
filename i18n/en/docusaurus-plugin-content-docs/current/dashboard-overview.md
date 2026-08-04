---
sidebar_position: 4
---

# Dashboard Overview

Two dashboard sections matter most for integration: **Developer**, for
your API credentials and webhooks, and **Modules**, for your payment
providers.

## Developer section

Once logged in, go to the **Developer** section of the KartaPay dashboard,
which has two pages:

- **API Keys**: create a key, which gives you a **Client ID** and
  **Client Secret** used to authenticate against the KartaPay API (see
  [Authentication](/developer-guide/getting-started/authentication)).
- **Webhooks**: add one or more **webhooks** to receive updates on payment
  status changes (see [Receive Webhooks](/developer-guide/guides/receive-webhooks)).

Each webhook is secured with a signature so you can verify that events
genuinely came from KartaPay — see [Verify Webhook
Signatures](/developer-guide/guides/verify-webhook-signatures).

## Modules section

Used to connect payment providers (Holo, MVola) to your merchant account —
see [Connect a Payment Provider](./connect-a-payment-provider).

:::info[Test payments on staging]
Staging simulates real payments without ever moving real money — none of
the accounts there are real. To let you start testing right away, a fake
MVola account is activated by default, so you can follow the
[create a payment guide](/developer-guide/guides/create-a-payment)
immediately without setting up a module first.
:::

:::tip Next step
Review the [going live checklist](./going-live-checklist) before switching
your integration to production.
:::
