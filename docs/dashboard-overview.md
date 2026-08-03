---
sidebar_position: 4
---

# Dashboard Overview

## Access section

Once logged in, go to the **Access** section of the KartaPay dashboard to:

- Create a JWT key, which gives you a **Client ID** and **Client Secret**
  used to authenticate against the KartaPay API (see [Authentication](/api/getting-started/authentication)).
- Add one or more **webhooks** to receive updates on payment status
  changes (see [Receive Webhooks](/api/guides/receive-webhooks)).

Each webhook is secured with a signature so you can verify that events
genuinely came from KartaPay — see [Verify Webhook
Signatures](/api/guides/verify-webhook-signatures).

## Modules section

Used to connect payment providers (Holo, MVola) to your merchant account —
see [Connect a Payment Provider](./connect-a-payment-provider).

Continue to the [Going Live Checklist](./going-live-checklist) before
switching your integration to production.
