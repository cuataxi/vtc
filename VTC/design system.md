# Design System --- Application VTC

Version : 1.0\
Référence visuelle : écran de réservation d'une course fourni.

## 1. Direction artistique

L'interface adopte un style **minimaliste, clair et professionnel**. La
carte occupe la partie supérieure de l'écran. Les informations de
réservation sont regroupées dans un panneau blanc placé en bas.

Principes à respecter :

-   Mettre en avant les informations utiles à la réservation.
-   Utiliser le jaune comme couleur d'accent et d'action.
-   Garder un fond majoritairement blanc ou gris très clair.
-   Utiliser des cartes aux formes arrondies et des espacements
    réguliers.
-   Limiter les ombres, les dégradés et les effets décoratifs.
-   Utiliser des icônes simples et facilement reconnaissables.
-   Conserver une hiérarchie visuelle claire entre le prix, les adresses
    et l'action principale.

Le résultat doit rester lisible, même sur un écran mobile de petite
taille.

## 2. Palette de couleurs

Les couleurs ci-dessous sont des valeurs de référence estimées à partir
de l'image. Elles peuvent être ajustées légèrement lors de
l'intégration.

  Rôle                         Couleur           Code
  ---------------------------- ----------------- -----------
  Couleur principale           Jaune VTC         `#FFB900`
  Variante principale          Jaune foncé       `#F2A900`
  Fond principal               Blanc             `#FFFFFF`
  Fond secondaire              Gris très clair   `#F4F5F8`
  Fond sélectionné             Jaune très pâle   `#FFF8E8`
  Texte principal              Noir doux         `#111216`
  Texte secondaire             Gris              `#6F7280`
  Bordure                      Gris clair        `#E8E9ED`
  Route sur la carte           Noir              `#171717`
  Eau sur la carte             Bleu clair        `#B9E0F1`
  Espaces verts sur la carte   Vert pâle         `#DDEFD9`

### Règles d'utilisation

-   Le jaune est réservé aux actions principales, aux marqueurs
    importants et aux éléments sélectionnés.
-   Le texte courant reste noir ou gris foncé.
-   Les surfaces secondaires utilisent le gris très clair.
-   Le fond sélectionné doit rester suffisamment pâle pour conserver un
    bon contraste avec le texte.
-   Ne pas utiliser le jaune comme couleur de fond pour de longs blocs
    de texte.

## 3. Typographie

Utiliser une police sans-serif moderne et lisible.

Polices recommandées : - `Inter` - `Roboto` - `SF Pro Display` sur les
environnements Apple - Police système sans-serif en solution de secours

### Échelle typographique

  Élément                Taille indicative Graisse
  -------------------- ------------------- -----------
  Titre de page                  24--28 px 600 à 700
  Prix principal                 22--26 px 700
  Titre de catégorie             18--20 px 500 à 600
  Adresse                        17--19 px 500
  Texte courant                  15--16 px 400
  Texte secondaire               13--15 px 400
  Petit indicateur               12--13 px 500

### Règles

-   Utiliser une hiérarchie simple.
-   Éviter les textes entièrement en majuscules.
-   Utiliser une graisse forte pour les prix et les actions importantes.
-   Ne pas multiplier les tailles de police dans un même composant.

## 4. Espacements et dimensions

Utiliser une échelle d'espacement cohérente basée sur 4 px.

  Token          Valeur
  ------------ --------
  `space-1`        4 px
  `space-2`        8 px
  `space-3`       12 px
  `space-4`       16 px
  `space-5`       20 px
  `space-6`       24 px
  `space-8`       32 px
  `space-10`      40 px

### Marges recommandées

-   Marge horizontale d'écran : 20 à 24 px.
-   Espacement entre deux sections : 24 à 32 px.
-   Espacement entre une icône et son texte : 12 à 16 px.
-   Espacement interne d'une carte : 16 px.
-   Hauteur minimale d'une zone interactive : 44 à 48 px.

Ces valeurs sont des références de conception. Elles peuvent être
adaptées selon la taille de l'écran.

## 5. Formes et bordures

  Élément                                  Rayon recommandé
  -------------------- ------------------------------------
  Petite étiquette                                    12 px
  Carte de catégorie                                  28 px
  Champ d'adresse                                     24 px
  Bouton principal                    32 px ou forme pilule
  Bouton rond                                          50 %
  Panneau inférieur      32 px en haut à gauche et à droite

### Bordures

-   Bordure standard : `1px solid #E8E9ED`.
-   Élément sélectionné : `2px solid #FFB900`.
-   Éviter les bordures foncées épaisses.

### Ombres

Les ombres doivent rester discrètes. Les réserver aux éléments qui
flottent au-dessus de la carte, comme le bouton retour ou l'indicateur
de durée.

Exemple de référence : `0 4px 16px rgba(0, 0, 0, 0.08)`

## 6. Composants de l'interface

### 6.1 Carte

La carte constitue l'arrière-plan de la zone supérieure.

Caractéristiques : - Fond cartographique clair. - Routes secondaires en
blanc ou gris très clair. - Eau en bleu pâle. - Espaces verts en vert
pâle. - Noms des rues en gris foncé. - Itinéraire principal en trait
noir ou très foncé. - Marqueurs de départ et d'arrivée jaunes.

L'itinéraire doit être facilement identifiable sans masquer les
informations géographiques.

### 6.2 Marqueurs de départ et d'arrivée

-   Forme circulaire ou marqueur de localisation.
-   Fond jaune principal.
-   Icône blanche centrée.
-   Taille suffisamment grande pour être repérée rapidement.
-   Départ et arrivée doivent avoir des icônes distinctes.

### 6.3 Bouton retour

-   Bouton circulaire blanc.
-   Icône flèche noire.
-   Ombre légère.
-   Zone interactive d'au moins 48 × 48 px.
-   Positionné dans une zone qui ne masque pas les informations
    essentielles de la carte.

### 6.4 Indicateur de durée

Exemple : `5 min`.

-   Fond blanc.
-   Texte noir.
-   Taille de texte autour de 18 à 20 px.
-   Coins arrondis.
-   Ombre discrète.
-   Ne pas utiliser le jaune pour cet indicateur afin de préserver la
    priorité visuelle du bouton principal.

### 6.5 Panneau inférieur de réservation

Le panneau regroupe les informations de la course.

Caractéristiques : - Fond blanc. - Coins supérieurs fortement
arrondis. - Largeur totale de l'écran. - Espacement interne régulier. -
Contenu organisé verticalement. - Peut rester fixé en bas de l'écran si
la carte doit conserver une zone visible.

Prévoir un défilement interne si le contenu dépasse la hauteur
disponible.

### 6.6 Sélecteur de catégorie de véhicule

Chaque catégorie est présentée dans une carte indépendante.

Informations affichées : - Illustration ou image du véhicule. - Nom de
la catégorie. - Prix estimé.

Exemples de catégories de la référence : - Economy - Comfort - Business

État normal : - Fond gris très clair. - Bordure discrète ou absente. -
Texte noir.

État sélectionné : - Fond jaune très pâle. - Bordure jaune de 2 à 3
px. - Nom et prix bien lisibles.

Règles : - Toutes les cartes doivent avoir la même hauteur. - Les
véhicules doivent être représentés avec des illustrations cohérentes. -
Le prix doit être plus visible que le nom de la catégorie. - La
sélection doit être compréhensible sans dépendre uniquement de la
couleur.

### 6.7 Champ d'adresse

Le champ d'adresse est présenté sous forme de ligne ou de carte
arrondie.

Structure : - Icône de localisation jaune à gauche. - Adresse au
centre. - Chevron à droite si le champ permet d'ouvrir une sélection.

Style : - Fond gris très clair. - Coins arrondis. - Texte noir. -
Hauteur indicative : 72 à 84 px.

Les champs de départ et d'arrivée doivent être visuellement cohérents,
tout en restant faciles à distinguer.

### 6.8 Informations de paiement

Structure : - Libellé secondaire : « Moyen de paiement ». - Valeur ou
moyen sélectionné en dessous.

Style : - Libellé gris. - Valeur noire. - Espacement vertical court. -
Zone cliquable si l'utilisateur peut modifier son moyen de paiement.

Les données sensibles ne doivent pas être affichées intégralement.
Utiliser une valeur masquée lorsque cela est nécessaire.

### 6.9 Bouton principal

Exemple de libellé : « Demander une course ».

Style : - Fond jaune principal. - Texte blanc. - Texte en gras. - Forme
pilule. - Icône facultative à droite, séparée du libellé par un trait
vertical fin. - Hauteur indicative : 64 à 72 px. - Largeur adaptée au
panneau, avec des marges latérales.

États : - Normal : jaune principal. - Appuyé : jaune foncé. - Désactivé
: gris moyen avec texte suffisamment contrasté. - Chargement :
indicateur de progression et prévention des clics multiples.

Le libellé doit rester explicite et ne pas être remplacé par une icône
seule.

## 7. Iconographie

Utiliser une seule famille d'icônes sur toute l'application.

Style recommandé : - Icônes simples. - Traits réguliers. - Formes
facilement identifiables. - Pas de mélange entre icônes pleines et
linéaires sans raison.

Icônes nécessaires : - Retour. - Localisation. - Départ. -
Destination. - Voiture. - Paiement. - Horloge ou durée. - Validation. -
Menu et navigation. - Profil utilisateur. - Historique des courses.

Couleurs : - Jaune pour les icônes d'action ou de localisation
importantes. - Noir pour les commandes neutres. - Blanc pour les icônes
placées sur un fond jaune.

## 8. Images et illustrations

-   Utiliser des illustrations de véhicules homogènes.
-   Garder une taille et un cadrage similaires pour chaque catégorie.
-   Préférer des images détourées sur fond transparent ou très clair.
-   Éviter les photos de véhicules avec des arrière-plans différents
    dans le même sélecteur.
-   Ne pas ajouter de décoration inutile autour des véhicules.

## 9. États interactifs

Tous les composants interactifs doivent disposer d'états visibles.

  État          Comportement visuel
  ------------- ------------------------------------------------------
  Normal        Style de base
  Survol        Légère variation de fond, si le support le permet
  Appuyé        Assombrissement léger ou réduction visuelle discrète
  Sélectionné   Bordure jaune et fond jaune pâle
  Désactivé     Contraste réduit, sans rendre le texte illisible
  Chargement    Indicateur de progression
  Erreur        Message explicite et couleur d'erreur cohérente
  Succès        Confirmation claire et discrète

Ne pas communiquer un état uniquement par la couleur. Ajouter un
libellé, une icône ou un indicateur lorsque nécessaire.

## 10. Organisation de l'écran mobile

L'écran de référence suit cette organisation :

1.  **Zone supérieure : carte**
    -   Carte interactive.
    -   Bouton retour.
    -   Durée estimée.
    -   Marqueurs de départ et d'arrivée.
    -   Tracé de l'itinéraire.
2.  **Zone inférieure : réservation**
    -   Sélecteur de catégorie.
    -   Adresse de départ.
    -   Adresse d'arrivée.
    -   Moyen de paiement.
    -   Bouton principal.

### Comportement adaptatif

-   Sur petit écran, réduire les espacements avant de réduire la taille
    du texte.
-   Conserver le bouton principal facilement accessible.
-   Éviter que le panneau inférieur masque complètement la carte.
-   Prévoir une zone de sécurité en bas de l'écran pour les appareils
    avec barre système.
-   Adapter la hauteur du panneau au contenu disponible.

## 11. Accessibilité et lisibilité

-   Respecter un contraste suffisant entre le texte et son arrière-plan.
-   Utiliser une taille de texte confortable sur mobile.
-   Prévoir des zones tactiles d'au moins 44 × 44 px.
-   Ajouter un libellé accessible aux icônes seules.
-   Ne pas utiliser uniquement la couleur pour signaler une sélection ou
    une erreur.
-   Prévoir des messages d'erreur compréhensibles.
-   Vérifier la lisibilité en extérieur et sur des écrans de luminosité
    différente.

## 12. Règles de cohérence

À respecter sur toutes les pages de l'application :

-   Conserver la même palette de couleurs.
-   Réutiliser les mêmes rayons de bordure.
-   Garder une échelle typographique commune.
-   Utiliser les mêmes styles de boutons et de champs.
-   Maintenir des espacements cohérents.
-   Utiliser une iconographie homogène.
-   Réserver le jaune aux actions et éléments importants.
-   Éviter les dégradés, les effets 3D décoratifs et les ombres
    excessives.
-   Ne pas ajouter de couleurs sans leur attribuer un rôle précis.

## 13. Variables CSS de référence

Les variables suivantes peuvent servir de base à l'intégration frontend.

``` css
:root {
  /* Colors */
  --color-primary: #FFB900;
  --color-primary-dark: #F2A900;
  --color-primary-soft: #FFF8E8;

  --color-background: #FFFFFF;
  --color-surface: #F4F5F8;
  --color-border: #E8E9ED;

  --color-text: #111216;
  --color-text-secondary: #6F7280;
  --color-white: #FFFFFF;

  --color-map-water: #B9E0F1;
  --color-map-green: #DDEFD9;
  --color-map-route: #171717;

  /* Typography */
  --font-family: Inter, Roboto, sans-serif;
  --font-size-small: 13px;
  --font-size-body: 16px;
  --font-size-subtitle: 20px;
  --font-size-title: 26px;

  /* Spacing */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;

  /* Radius */
  --radius-small: 12px;
  --radius-card: 28px;
  --radius-field: 24px;
  --radius-button: 999px;
  --radius-panel: 32px;

  /* Borders and shadows */
  --border-width: 1px;
  --border-selected: 2px;
  --shadow-floating: 0 4px 16px rgba(0, 0, 0, 0.08);
}
```

## 14. Limites de la référence

Cette charte est construite à partir d'un seul écran de réservation
mobile. Elle définit le style visuel et les composants visibles dans
cette référence.

Les éléments suivants ne sont pas déterminés par l'image et devront être
définis séparément avant leur réalisation : - Les couleurs des états
d'erreur et de succès. - Les interfaces de connexion et d'inscription. -
Les tableaux de bord administrateur et chauffeur. - Les écrans
d'historique, de profil et de paramètres. - Les règles détaillées de
navigation. - Les règles métier et les comportements backend.

Les nouveaux écrans devront reprendre les fondations de cette charte
sans reproduire nécessairement la disposition de l'écran de réservation.
