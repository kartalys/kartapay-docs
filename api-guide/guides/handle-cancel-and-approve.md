---
sidebar_position: 2
---

# Gérer l'annulation et l'approbation

Après avoir [créé un paiement](./create-a-payment) et redirigé le client
vers la page de paiement, l'un des deux cas suivants se produit.

## Annulation

Lorsque le client clique sur **Annuler** depuis la page KartaPay, il est redirigé vers le
`cancelUrl` que vous avez fourni lors de la création du paiement.

## Approbation

Une fois que le client reçoit la demande de confirmation sur son téléphone et approuve le paiement, il est redirigé vers le `successUrl` que vous avez
fourni lors de la création du paiement.

:::info
Une redirection vers `successUrl` signifie que le client a terminé le
parcours d'approbation — ce n'**est pas** une preuve que le paiement a été
réglé. Confirmez le statut final via le [webhook](./receive-webhooks)
avant de traiter la commande.
:::

:::tip[Étape suivante]
Passez à [Recevoir des webhooks](./receive-webhooks) pour obtenir le
statut de paiement faisant foi.
:::
