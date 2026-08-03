---
sidebar_position: 2
---

# Handle Cancel & Approve

After you [create a payment](./create-a-payment) and redirect the customer
to the checkout page, one of two things happens.

## Cancel

```mermaid
sequenceDiagram
    actor Customer
    participant UserAgent
    participant Merchant
    participant KartaPay

    Customer->>UserAgent: Cancel payment
    UserAgent->>KartaPay: Cancel payment
    KartaPay-->>UserAgent: redirect (cancel url)
    UserAgent-->>Customer: display Merchant cancel page
```

When the customer clicks **Cancel**, they are redirected to the
`cancelUrl` you provided when creating the payment.

## Approve

```mermaid
sequenceDiagram
    actor Customer
    participant UserAgent
    participant Merchant
    participant KartaPay
    participant Gateway

    Customer->>UserAgent: Select gateway
    UserAgent->>KartaPay: Submit payment (gateway)
    KartaPay->>Gateway: Create payment
    Gateway-->>KartaPay: created
    KartaPay-->>UserAgent: redirect (approve url)
    UserAgent-->>Customer: display Gateway approve page
    Customer->>UserAgent: Approve payment
    UserAgent->>Gateway: Approve payment
    Gateway-->>KartaPay: redirect (success url)
    KartaPay-->>UserAgent: display Merchant success page
```

After the customer approves the payment on the provider's (Gateway's) own
page, they are redirected to the `successUrl` you provided when creating
the payment.

:::info
A redirect to `successUrl` means the customer completed the approval flow
— it is **not** proof the payment settled. Confirm the final status via
the [webhook](./receive-webhooks) before fulfilling an order.
:::

Continue to [Receive Webhooks](./receive-webhooks) to get the
authoritative payment status.
