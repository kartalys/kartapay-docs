---
sidebar_position: 2
---

# Environments & Base URLs

| Purpose | Production | Staging |
|---|---|---|
| Dashboard | https://dashboard.kartapay.me | https://dashboard-staging.kartapay.me |
| API | https://api.kartapay.me | https://api-staging.kartapay.me |
| Checkout (submitUrl host) | https://checkout.kartapay.me | https://checkout-staging.kartapay.me |

Auth is different: it uses a **single host** (`auth.kartapay.me`) with the
environment as a path segment, not a separate staging subdomain:

| Purpose | Production | Staging |
|---|---|---|
| Auth (token) | `https://auth.kartapay.me/production/token` | `https://auth.kartapay.me/staging/token` |

See [Authentication](./authentication) for a full working example.

All requests should include:

```
Accept: application/json
Accept-Language: fr-FR   # or another supported locale, optional
Authorization: Bearer <access_token>
Content-Type: application/json
```

Continue to [Create a Payment](../guides/create-a-payment) to make your
first API call.
