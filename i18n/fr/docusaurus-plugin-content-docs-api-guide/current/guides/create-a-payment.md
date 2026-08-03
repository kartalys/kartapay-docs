---
sidebar_position: 1
---

# Créer un paiement

## Prérequis

- Un point de terminaison HTTP GET public pour recevoir les callbacks de
  **succès**.
- Un point de terminaison HTTP GET public pour recevoir les callbacks
  d'**annulation**.
- Un `clientId` unique que vous générez par paiement, utilisé pour
  rapprocher le paiement entre votre système et KartaPay.

:::warning
KartaPay ne fournit aucune couche de sécurité pour ces points de
terminaison publics du marchand. Vous êtes responsable de leur
sécurisation.
:::

## Déroulement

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

1. Obtenez un jeton d'accès (voir
   [Authentification](../getting-started/authentication)).
2. Envoyez une requête `POST` de paiement à `/v1/payments`.
3. Redirigez le client vers le `submitUrl` renvoyé dans la réponse.

## Requête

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

## Réponse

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

Redirigez le client vers `data.billing.submitUrl` pour finaliser le
paiement avec le fournisseur de son choix (par ex. Holo, MVola).

Continuez vers [Gérer l'annulation et
l'approbation](./handle-cancel-and-approve) pour voir la suite.
