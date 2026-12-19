---
sidebar_position: 3
---

# Recevoir des webhooks

Une redirection vers `successUrl` indique seulement que le client a
terminé le parcours d'approbation dans son navigateur — ce n'est pas une
preuve faisant foi du paiement. Utilisez les webhooks pour savoir avec
certitude quand un paiement est confirmé.

## Prérequis

- Un point de terminaison HTTP **POST** public pour recevoir les webhooks.

:::warning
KartaPay ne fournit aucune couche de sécurité pour ce point de terminaison
public du marchand. Vous êtes responsable de sa sécurisation — voir
[Vérifier la signature des webhooks](./verify-webhook-signatures).
:::

## Configurer un webhook

Dans la page **Webhooks** de la section **Développeur** de votre [tableau
de bord KartaPay](/user-guide/dashboard-overview), ajoutez une ou plusieurs URLs
de webhook. Vous pouvez enregistrer plusieurs webhooks pour recevoir les
mises à jour de statut des paiements.

## Contenu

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

Vérifiez toujours l'en-tête `KartaPay-Signature` avant de faire confiance
au contenu.

## Paiement MVola sans réponse ou tardif

Un paiement MVola passe au statut `processing` dès que la demande arrive
sur le téléphone du client : il ne peut plus être annulé. Le paiement
renvoyé par l'API (pas le webhook) porte un champ `expiresAt`, qui
indique jusqu'à quand KartaPay attend la réponse de MVola.

- **Sans réponse :** peu après `expiresAt`, KartaPay demande le statut du
  paiement à MVola. S'il n'est toujours pas confirmé, le paiement passe en
  `failed` et vous recevez un webhook `payment.failed`, comme pour un
  paiement refusé. Si MVola est injoignable, le paiement reste en
  `processing` jusqu'à sa réponse.
- **Débit tardif :** si MVola débite le client après que le paiement a
  échoué ou a été annulé, le paiement passe en `late` et vous recevez un
  webhook `payment.late`. Ce statut est final : le paiement ne passera
  jamais en `completed`. Remboursez le client ou honorez la commande
  manuellement.

Fondez vos décisions sur le champ `status`, couvert par la
[signature](./verify-webhook-signatures), plutôt que sur `topic`.

:::tip[Étape suivante]
Implémentez la [vérification de la signature des
webhooks](./verify-webhook-signatures) avant de traiter un seul événement
en production.
:::
