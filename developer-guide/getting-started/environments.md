---
sidebar_position: 1
---

# Environnements

| Usage | Production | Staging |
|---|---|---|
| Dashboard | https://dashboard.kartapay.me | https://dashboard-staging.kartapay.me |
| API | https://api.kartapay.me | https://api-staging.kartapay.me |

L'authentification fonctionne différemment : elle utilise un **hôte
unique** (`auth.kartapay.me`) avec l'environnement en tant que segment de
chemin, et non un sous-domaine de staging distinct :

| Usage | Production | Staging |
|---|---|---|
| Auth (jeton) | `https://auth.kartapay.me/prod/token` | `https://auth.kartapay.me/staging/token` |

Voir [Authentification](./authentication) pour un exemple complet
fonctionnel.

:::info[Paiements de test en staging]
L'environnement de staging simule des paiements réels sans jamais déplacer
d'argent : aucun des comptes n'y est réel. Pour vous permettre de tester
sans délai, un compte MVola factice y est activé par défaut — vous pouvez
donc suivre le [guide de création d'un paiement](../guides/create-a-payment)
immédiatement, sans configurer de module au préalable.
:::

Toutes les requêtes doivent inclure :

```
Accept: application/json
Authorization: Bearer <access_token>
Content-Type: application/json
```

:::tip[Étape suivante]
Passez à [Créer un paiement](../guides/create-a-payment) pour effectuer
votre premier appel API.
:::
