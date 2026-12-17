# 3 bots connectés

1. Les bots chargent directement leur `.env.example`; conserve ces fichiers privés et ne partage pas les jetons.
2. Mettre les IDs Discord d'eklm-protection et nodes-donnees dans `five-bot/.env.example` (BOT_USER_IDS), pas leurs jetons.
3. Lancer les 3 bots : `pm2 start ecosystem.config.js` (ou `npm start` dans chaque dossier).
4. Sur Discord : `/setup` (sans reset). Les salons déjà présents sont conservés et les nouveaux sont créés :

   | | 🇫🇷 Français | 🇺🇸 Américain |
   |---|---|---|
   | Actualités (eklm-protection) | `📰・actualité` | `📰・news` |
   | Commandes (nodes-donnees) | `⌨️・commandes` | `⌨️・commands` |

5. Redémarrer eklm-protection et nodes-donnees une fois après /setup : `pm2 restart all`.
6. Poster le règlement : `/reglement` (eklm-protection). Les anciens salons `news-us / news-fr / news-dev / news-gaming`
   ne sont plus utilisés : tu peux les supprimer à la main.

## Ce qui a changé
- **Règlement** : 2 embeds (FR + US) avec vrais drapeaux en image, 7 règles + sanctions, et 2 boutons verts avec un **M**
  à la place de la coche ✅ (l'emoji M est envoyé tout seul au bot au démarrage, sinon Ⓜ️ en secours).
- **Actualités** : tous les sujets (marchés, développement, internet, FiveM/GTA) arrivent automatiquement dans
  le salon actualité de chaque langue, sans aucune commande. Les flux sont dans `eklm-protection/feeds.json`.
- **Commandes** : un salon par langue avec un panneau propre (`/aide`, menu de catégories avec exemples).
  `/setup-commandes` (admin) crée/rafraîchit les panneaux si besoin.

## Nouveautés v3 : entraide, réputation, IA FiveM, anti-malware
**Forum d'entraide + statut résolu** (nodes-donnees)
- `/setup-forum` (admin) crée `🙋・forum-aide-dev` (FR) et `🙋・dev-help-forum` (US) dans les catégories « Aide Dev / Dev Help », avec les tags Ouvert / Résolu + sujets (Lua, SQL, NUI…).
- Chaque nouveau post reçoit un guide (code + erreur complète). La première piste IA est désactivée par défaut; `FORUM_AI_AUTOREPLY=true` l'active et envoie le post à Anthropic.
- L'auteur (ou le staff) fait `/resolu aidant:@membre` (US : `/solved helper:@member`) → tag ✅ Résolu, post archivé, points à l'aidant.

**Réputation** : +10 points par aide validée, `/merci @membre` (+2, max 3 par jour, 1 fois par personne et par jour), `/rep`, `/top`.
Rôles automatiques : 🧑‍🏫 Helper (30 pts), 🏅 Expert (150), 🏆 Legend (500). Le rôle du bot doit être **au-dessus** de ces rôles ; il lui faut aussi *Gérer les rôles*, *Gérer les fils/posts* et *Gérer les salons*.

**IA FiveM** : `/ask` connaît Lua, ESX/QBCore/QBox, ox_lib, NUI, txAdmin… ; `/debug erreur:… code:… framework:…` répond en Cause / Correction / Vérification.
L'IA refuse d'aider à cracker, leaker ou contourner la protection (escrow, Tebex) de scripts payants.

**Anti-malware / anti-phishing** (eklm-protection, `ENABLE_SCANNER=true`) : supprime les `.exe/.bat/.scr/.ps1…`, liens raccourcis et traceurs d'IP, faux liens Discord/Steam/Nitro, invitations non autorisées (`INVITE_ALLOW_CODES`) et le partage de scripts piratés/leaks (règle 3). 3 infractions en 24 h = mute 1 h ; tout est loggé dans `🚫・sanctions`. Le staff (Gérer les messages) est exempté, les 🤝 Partner peuvent poster des invitations.
⚠️ Active « Message Content Intent » sur ce bot dans le Developer Portal **avant** de mettre `ENABLE_SCANNER=true`, sinon il ne démarre pas.

## Nouveautés v4 : guides d'apprentissage + actus toutes les 4 minutes
**Guides interactifs** (nodes-donnees) : `/dev` (c'est quoi le dev, comment apprendre), `/siteweb` (créer un site) et `/fivemdev` (développer pour FiveM).
Chaque guide s'ouvre avec un **menu de rubriques** : 📖 C'est quoi · 🚀 Par où commencer · 🗺️ Feuille de route · 📚 Ressources gratuites · 🧰 Outils · 🎯 Projets · 💼 Métiers & revenus · 💡 Conseils & pièges · 🙋 Poser une question.
- Bouton **🤖 Pose ta question à l'IA** : formulaire → réponse pédagogique privée (même quota que `/ask`).
- Bouton **🇫🇷 / 🇺🇸** pour changer de langue (la langue est choisie automatiquement selon le salon ou la langue Discord).
- Celui qui a lancé la commande change son propre message ; les autres reçoivent des réponses privées (rien ne change pour les autres).
- Ils sont aussi dans le panneau `/aide` (catégorie 🎓 Apprendre).

**Actualités** : mises à jour **toutes les 4 minutes** (`FEED_CRON` dans `.env.example` pour changer), flux lus en parallèle. Nouveaux flux de releases `ox_lib` et `oxmysql` (dépôts `communityox`, les anciens `overextended` sont archivés).
Corrections : un flux ajouté après coup ne poste plus tout d'un coup, et après un tout premier lancement les actus ne restent plus bloquées jusqu'au redémarrage.
Note : Reddit limite parfois les lecteurs RSS (erreur 429 dans les logs, sans gravité). Pour ajouter un flux : une ligne dans `eklm-protection/feeds.json`.

⚠️ Dans cette installation, les bots lisent `.env.example` directement. Ces fichiers contiennent des secrets et sont ignorés par Git; ne les partage jamais.
