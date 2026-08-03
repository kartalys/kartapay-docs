---
sidebar_position: 2
---

# Gérer l'annulation et l'approbation

Après avoir [créé un paiement](./create-a-payment) et redirigé le client
vers la page de paiement, l'un des deux cas suivants se produit.

## Annulation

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

Lorsque le client clique sur **Annuler**, il est redirigé vers le
`cancelUrl` que vous avez fourni lors de la création du paiement.

## Approbation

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

Une fois que le client approuve le paiement sur la page propre au
fournisseur (Gateway), il est redirigé vers le `successUrl` que vous avez
fourni lors de la création du paiement.

:::info
Une redirection vers `successUrl` signifie que le client a terminé le
parcours d'approbation — ce n'**est pas** une preuve que le paiement a été
réglé. Confirmez le statut final via le [webhook](./receive-webhooks)
avant de traiter la commande.
:::

Continuez vers [Recevoir des webhooks](./receive-webhooks) pour obtenir le
statut de paiement faisant foi.
