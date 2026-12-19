---
sidebar_position: 3
---

# Receive Webhooks

A redirect to `successUrl` only tells you the customer finished the
approval flow in their browser — it is not authoritative proof of payment.
Use webhooks to know for certain when a payment is confirmed.

## Requirements

- A public HTTP **POST** endpoint to receive webhooks.

:::warning
KartaPay does not provide any security layer for this merchant public
endpoint. You are responsible for securing it — see [Verify Webhook
Signatures](./verify-webhook-signatures).
:::

## Configure a webhook

On the **Webhooks** page of the **Developer** section of your [KartaPay
dashboard](/user-guide/dashboard-overview), add one or more webhook URLs. You
can register multiple webhooks to receive updates on payment status
changes.

## Payload

```
HTTP POST https://merchant.com/api/notifications
KartaPay-Signature: 022dec5b0a7ad7135dfe3a14b3dd52f3961e3f1341628fded401d178ac41101b
```

```json
{
  "topic": "payment.completed",
  "timestamp": "2025-01-23T18:37:17.115Z",
  "type": "payment",
  "data": {
    "id": "67928bcc4c9deaf5696a0942",
    "status": "completed",
    "captured": true,
    "total": {
      "value": "1475",
      "currency": "KMF"
    },
    "submittedAt": "2025-01-23T18:34:58.846Z",
    "clientId": "de627e0d87fd2bdcdd7bf72b2c436379",
    "providerId": "053A4F9526",
    "source": "MVK"
  }
}
```

Always verify the `KartaPay-Signature` header before trusting the payload.

## MVola payment without answer or late

An MVola payment moves to `processing` as soon as the request reaches the
customer's phone: it can no longer be canceled. The payment returned by the
API (not the webhook) carries an `expiresAt` field, which tells until when
KartaPay waits for MVola's answer.

- **No answer:** shortly after `expiresAt`, KartaPay asks MVola for the
  payment status. If it is still not confirmed, the payment moves to
  `failed` and you receive a `payment.failed` webhook, as for a declined
  payment. If MVola cannot be reached, the payment stays `processing` until
  it answers.
- **Late debit:** if MVola debits the customer after the payment failed or
  was canceled, the payment moves to `late` and you receive a
  `payment.late` webhook. This status is final: the payment never moves to
  `completed`. Refund the customer or fulfill the order by hand.

Base your decisions on the `status` field, covered by the
[signature](./verify-webhook-signatures), rather than on `topic`.

:::tip Next step
Implement [webhook signature verification](./verify-webhook-signatures)
before processing a single event in production.
:::
