---
sidebar_position: 5
---

# Errors & Idempotency

## Error format

KartaPay API errors follow the [RFC 7807 Problem Details](https://www.rfc-editor.org/rfc/rfc7807)
format:

```json
{
  "type": "https://api.kartapay.me/errors/validation-error",
  "title": "Validation Error",
  "status": 422,
  "detail": "purchase.total.value must be a positive integer string"
}
```

Common status codes you should handle explicitly:

| Status | Meaning |
|---|---|
| 401 | Missing or expired access token — request a new one (see [Authentication](./getting-started/authentication)) |
| 403 | Token valid but not authorized for this resource |
| 404 | Resource not found |
| 409 | Conflict — e.g. attempting to cancel an already-completed payment |
| 422 | Unprocessable entity — request was well-formed but invalid |
| 429 | Too many requests — back off and retry |

## Idempotency

Use a unique `clientId` per payment (see [Create a
Payment](./guides/create-a-payment)) so you can safely retry a request
after a network error without risking a duplicate payment — check for an
existing payment with that `clientId` before creating a new one if a
request times out.
