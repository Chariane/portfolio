# Assistant IA

L’interface envoie la conversation à `/api/assistant`. Le modèle et le contexte métier sont gérés côté serveur ; aucune clé n’est exposée dans le navigateur. Si la génération n’est pas configurée ou indisponible, l’assistant conserve ses réponses guidées sans afficher de message technique au visiteur. Il sait expliquer son identité, sa mission et ses limites sans prétendre être Nadège ni inventer sa propre architecture.

## Activation

L’API est volontairement inactive par défaut. Sur un déploiement Vercel, l’activation nécessite `ASSISTANT_AI_ENABLED=true` et un accès AI Gateway (`VERCEL_OIDC_TOKEN` fourni à une fonction Vercel, ou `AI_GATEWAY_API_KEY` dans les variables d’environnement du projet). Le modèle configuré est `openai/gpt-4.1-mini`.

La page Hugging Face dédiée à l’offre gratuite indique actuellement qu’aucun crédit mensuel n’est inclus pour un compte gratuit. Ne pas compter sur l’ancien montant de 0,10 $ qui apparaît encore dans une page de documentation moins récente. Avant toute activation d’un fournisseur, vérifier ses conditions d’âge, les crédits, les dépenses possibles et le traitement des messages. Le code limite la taille du contexte et applique une limite de débit indicative, mais une fonction serverless ne fournit pas à elle seule un quota journalier persistant. Ne pas activer sans plafond de dépense adapté.

Les messages sont transmis au fournisseur d’IA pour générer les réponses. L’interface demande aux visiteurs de ne pas saisir d’informations confidentielles. L’assistant peut préparer un brief et proposer des liens de contact, mais ne transmet aucun message lui-même.
