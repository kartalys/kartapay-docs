---
sidebar_position: 2
---

# Environments & Base URLs

| Purpose | Production | Staging |
|---|---|---|
| Dashboard | https://dashboard.kartapay.me | https://dashboard-staging.kartapay.me |
| Auth (token) | https://auth.kartapay.me | https://auth-staging... (see dashboard) |
| API | https://api.kartapay.me | https://api-staging.kartapay.me |
| Checkout (submitUrl host) | https://checkout.kartapay.me | https://checkout-staging.kartapay.me |

All requests should include:

```
Accept: application/json
Accept-Language: fr-FR   # or another supported locale, optional
Authorization: Bearer <access_token>
Content-Type: application/json
```

Continue to [Create a Payment](../guides/create-a-payment) to make your
first API call.
