# Bots Discord : five-bot, eklm-protection & nodes-donnees

## NODEVERSE — parcours automatique

Sur le serveur **Nodes.js**, `five-bot` publie les outils NODEVERSE et construit/actualise au démarrage les salons manquants, les catégories FR et US, les rôles et les panneaux d’accueil. Les guides FiveM, Web, IA et cybersécurité sont publiés dans les salons de ressources. Les actualités FR/US sont relayées automatiquement par `eklm-protection`.

Le nouveau membre suit un seul parcours : **Bienvenue → lire et accepter le règlement → choisir Français, English (US), ou les deux**. L’acceptation donne le rôle Membre; les salons de langue, les tickets et les rôles facultatifs sont ensuite accessibles. Les membres déjà présents doivent accepter une fois et reprendre leur langue. Le bot garde un marqueur local pour ne pas leur redemander à chaque redémarrage.

Les outils `/cve`, `/ip-info`, `/domain-info`, `/ssl-check`, `/password-check`, `/headers-check`, `/security-news`, `/hash`, `/port-check`, `/html`, `/css`, `/javascript`, `/python`, `/react`, `/api`, `/regex`, `/github`, `/docs` et `/website-check` sont dans le panneau de commandes et indiquent leur salon adapté. Les scans de port sont limités à `localhost` ou aux hôtes explicitement autorisés.

Les canaux sécurité servent à la prévention et aux tests autorisés. Le règlement interdit les leaks/dumps volés, scripts payants republiés, assets piratés et contournements de licences; les exemples personnels, ressources open source et labos légaux sont les bienvenus.

Prérequis : Node.js 18+.

## Configuration et déploiement

Les trois bots chargent directement leur `.env.example`. Ces fichiers contiennent des secrets : garde-les privés et ignorés par Git. Chaque bot doit utiliser son propre jeton Discord.

Dans `five-bot/.env.example`, renseigne `BOT_USER_IDS` avec les identifiants Discord des bots `eklm-protection` et `nodes-donnees` afin qu'ils puissent accéder aux salons créés pour eux. Utilise leurs IDs de compte, jamais leurs jetons.

Active les intents nécessaires dans le portail développeur Discord :
- `five-bot` et `eklm-protection` : **Server Members Intent**.
- `nodes-donnees` : **Message Content Intent**.
- `eklm-protection` : **Message Content Intent** seulement si tu actives le scanner avec `ENABLE_SCANNER=true`.

Installe les dépendances dans chaque dossier avec `npm install`, puis lance les bots. `five-bot/.env.example` cible le serveur **Nodes.js**. Le bootstrap NODEVERSE se fait au démarrage; `/setup` reste disponible aux administrateurs pour réparer une installation, sans option `reset`. Les anciens salons et leurs messages sont conservés.

## Nouveautés v4

- Guides interactifs `/dev`, `/siteweb` et `/fivemdev`.
- Forums d'aide FR/US, `/debug`, réputation (`/merci`, `/rep`, `/top`) et statut résolu (`/resolu`, `/solved`).
- Scanner anti-phishing/malware facultatif dans `eklm-protection`. Il est désactivé par défaut; l'activer peut supprimer des messages et appliquer un délai d'une heure après plusieurs infractions.
- Flux RSS mis à jour toutes les quatre minutes, avec les nouvelles sources `ox_lib`, `oxmysql`, CERT-FR, CISA et les actualités France/États-Unis.

Les réponses à `/ask`, `/debug` et aux questions explicitement envoyées à l'IA sont traitées par Anthropic. L'auto-réponse IA aux posts du forum est désactivée par défaut; `FORUM_AI_AUTOREPLY=true` la rend active et transmet le contenu du post à Anthropic.

La commande `/site` reste limitée aux hôtes listés dans `SITE_ALLOWED_HOSTS`, en HTTPS, sans redirections et avec blocage des adresses IP privées.
