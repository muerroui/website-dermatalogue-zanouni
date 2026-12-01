# Audit SEO local — 1 décembre 2026

Cible : `http://localhost:3000/`. Les résultats décrivent la version locale et ne prouvent ni le déploiement ni l’indexation du site public.

## Couverture

Le crawler Claude SEO a parcouru 134 URL : 132 réponses 200 et deux redirections 307 vers WhatsApp pour les rendez-vous. Ces deux destinations externes n’ont pas été suivies ; le crawler signale donc deux erreurs et indique `crawl_complete: false`. Le sitemap comporte des URL de production, que le crawler ne rattache pas à localhost : sa couverture et les pages orphelines ne sont pas vérifiées. Aucun score global n’est attribué.

## Priorités

1. **Langue des pages arabes.** Le HTML initial de `/ar` et de `/ar/specialites/dermatologie-medicale/acne` déclare `lang="fr"`. Le document de la fiche Acné reste en français après chargement, même si son contenu est dans un conteneur RTL. Définir la langue du document côté serveur pour les routes arabes, puis vérifier les deux langues et les navigations.
2. **Articles de conseils dans le sitemap.** `/conseils/acne-et-soins-de-la-peau` répond 200 mais ne figure pas dans `/sitemap.xml`. Le générateur inclut les pages générales et les fiches de spécialité, sans les articles. Ajouter les articles publiés et leurs équivalents arabes, puis vérifier canoniques et hreflang.
3. **Validation des données médicales structurées.** La fiche Acné fournit `lastReviewed` et `reviewedBy` dans `MedicalWebPage`. Vérifier que chaque date et chaque attribution correspondent à une relecture réelle. Ne pas présenter comme validé un contenu non confirmé.
4. **Titres longs.** 109 des 134 URL parcourues ont un titre de plus de 70 caractères. Cette mesure ne prédit pas l’affichage exact de Google ; examiner en priorité les titres répétant le nom du cabinet.

## Contrôles satisfaisants et limites

- Le crawler ne signale pas de titre ou de description manquant ni de doublons exacts parmi les URL parcourues. Les deux URL sans H1 sont des redirections.
- Sur les pages échantillonnées, les canoniques et hreflang pointent vers le domaine public : les avertissements de différence d’hôte sont attendus en environnement local, et ne constituent pas en eux-mêmes une erreur de production.
- L’accueil possède une description, un seul H1 et un JSON-LD `MedicalClinic` avec ville et code postal séparés.
- Le contrôle automatique signale des images avec `alt` vide : cela inclut les images décoratives et ne doit pas être interprété automatiquement comme une erreur d’accessibilité.
- La balise GTM-TNXQT249 apparaît une fois sur l’accueil local. La réception des événements dans Google Tag Manager n’a pas été vérifiée.
- Le rendu mobile a été contrôlé ponctuellement à 390 px sur plusieurs pages, sans débordement détecté dans cet échantillon.
- Les Core Web Vitals réels, les positions, le trafic, Search Console, GA4, l’indexation et les backlinks ne sont pas mesurés. Les résultats d’un serveur de développement local ne représentent pas les performances de production.
