---
sidebar_position: 2
---

# Environments

| Purpose | Production | Staging |
|---|---|---|
| Dashboard | https://dashboard.kartapay.me | https://dashboard-staging.kartapay.me |
| API | https://api.kartapay.me | https://api-staging.kartapay.me |

Auth is different: it uses a **single host** (`auth.kartapay.me`) with the
environment as a path segment, not a separate staging subdomain:

| Purpose | Production | Staging |
|---|---|---|
| Auth (token) | `https://auth.kartapay.me/prod/token` | `https://auth.kartapay.me/staging/token` |

See [Authentication](./authentication) for a full working example.

:::info[Test payments on staging]
Staging simulates real payments without ever moving real money — none of
the accounts there are real. To let you start testing right away, a fake
MVola account is activated by default, so you can follow the
[create a payment guide](../guides/create-a-payment) immediately without
setting up a module first.
:::

All requests should include:

```
Accept: application/json
Authorization: Bearer <access_token>
Content-Type: application/json
```

:::tip Next step
Move on to [Create a Payment](../guides/create-a-payment) to make your
first API call.
:::
