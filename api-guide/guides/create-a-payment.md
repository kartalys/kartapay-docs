---
sidebar_position: 1
---

# Create a Payment

## Requirements

- A public HTTP GET endpoint to receive **successful** callbacks.
- A public HTTP GET endpoint to receive **cancellation** callbacks.
- A unique `clientId` you generate per payment, used to reconcile the
  payment between your system and KartaPay.

:::warning
KartaPay does not provide any security layer for these merchant public
endpoints. You are responsible for securing them.
:::

## Flow

```mermaid
sequenceDiagram
    actor Customer
    participant UserAgent
    participant Merchant
    participant KartaPay

    Customer->>UserAgent: Select KartaPay for payment
    UserAgent->>Merchant: Request payment
    Merchant->>KartaPay: Request payment (success url, cancel url)
    KartaPay-->>Merchant: created
    Merchant-->>UserAgent: redirect (submit url)
    UserAgent-->>Customer: display KartaPay submission page
```

1. Obtain an access token (see [Authentication](../getting-started/authentication)).
2. `POST` a payment request to `/v1/payments`.
3. Redirect the customer to the `submitUrl` from the response.

## Request

```bash
curl --request POST \
  --url https://api-staging.kartapay.me/v1/payments \
  --header 'Accept: application/json' \
  --header 'Accept-Language: fr-FR' \
  --header 'Authorization: Bearer eyJhbGciOiJSUzI1NiIsInR5cCIgOiAi...' \
  --header 'Content-Type: application/json' \
  --data '{
    "purchase": {
      "total": {
        "value": "1475",
        "currency": "KMF"
      }
    },
    "clientId": "de627e0d87fd2bdcdd7bf72b2c436379",
    "cancelUrl": "https://merchant.com/checkout/cancel",
    "successUrl": "https://merchant.com/checkout/success"
  }'
```

## Response

```json
{
  "next": "https://checkout-staging.kartapay.me/payment/submit/67928bcc4c9deaf5696a0942",
  "data": {
    "id": "67928bcc4c9deaf5696a0942",
    "status": "pending",
    "captured": false,
    "purchase": {
      "total": {
        "value": "1475",
        "currency": "KMF"
      }
    },
    "cancelUrl": "https://merchant.com/checkout/cancel",
    "successUrl": "https://merchant.com/checkout/success",
    "billing": {
      "submitUrl": "https://checkout-staging.kartapay.me/payment/submit/67928bcc4c9deaf5696a0942"
    },
    "createdAt": "2025-01-23T15:51:08.625Z"
  }
}
```

Redirect the customer to `data.billing.submitUrl` to complete the payment
with their chosen provider (e.g. Holo, MVola).

Continue to [Handle Cancel &
Approve](./handle-cancel-and-approve) to see what happens next.
