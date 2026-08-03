---
sidebar_position: 2
---

# Environnements et URLs de base

| Usage | Production | Staging |
|---|---|---|
| API | https://api.kartapay.me | https://api-staging.kartapay.me |
| Dashboard | https://dashboard.kartapay.me | https://dashboard-staging.kartapay.me |

L'authentification fonctionne différemment : elle utilise un **hôte
unique** (`auth.kartapay.me`) avec l'environnement en tant que segment de
chemin, et non un sous-domaine de staging distinct :

| Usage | Production | Staging |
|---|---|---|
| Auth (jeton) | `https://auth.kartapay.me/production/token` | `https://auth.kartapay.me/staging/token` |

Voir [Authentification](./authentication) pour un exemple complet
fonctionnel.

Toutes les requêtes doivent inclure :

```
Accept: application/json
Authorization: Bearer <access_token>
Content-Type: application/json
```

Continuez vers [Créer un paiement](../guides/create-a-payment) pour
effectuer votre premier appel API.
