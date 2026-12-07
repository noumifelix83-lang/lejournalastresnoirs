import type { RubriqueSlug } from "./rubriques";

// Ces types décrivent la forme du contenu telle que les composants
// l'attendent. `src/lib/content.ts` les sert aujourd'hui depuis des données
// statiques ; le jour où le CMS (Sanity) est branché, seul ce fichier change
// — les composants et ces types restent identiques.

export interface ArticleImage {
  legende?: string;
  url?: string;
  width?: number;
  height?: number;
  /** Point focal (0–1) choisi dans le Studio, pour le recadrage des vignettes. */
  focalX?: number;
  focalY?: number;
}

export interface Article {
  slug: string;
  rubrique: RubriqueSlug;
  titre: string;
  chapo?: string;
  extrait?: string;
  auteur?: string;
  auteurRole?: string;
  auteurPhoto?: ArticleImage;
  publieIl_y_a: string; // ex. "Il y a 2 heures" — remplacé par une vraie date une fois le CMS branché
  image?: ArticleImage;
  /** URL d'une vidéo (message, capsule…), affichée au-dessus du corps de l'article. */
  video?: string;
  aLaUne?: boolean;
  /** Corps de l'article en Portable Text (Sanity) — absent pour un article de démonstration. */
  corps?: unknown;
  /** Nombre de lectures, incrémenté via /api/vues — absent pour un article de démonstration. */
  vues?: number;
}

export interface PortraitFeature {
  citation: string;
  nom: string;
  role: string;
  extrait: string;
  slug: string;
  image?: ArticleImage;
}

export interface LivreVitrine {
  genre: string;
  titre: string;
}
