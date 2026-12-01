export const BRAND_COLOR = 0x10b981
export const RECORD_COLOR = 0xf59e0b

/** Distance en mètres → « 10,50 » (virgule : ces textes sont lus en français). */
export function km(meters: number): string {
  return (meters / 1000).toFixed(2).replace(".", ",")
}

// Discord refuse tout le message si le titre d'un embed dépasse 256 caractères.
const TITLE_MAX = 256

/**
 * Titre d'embed tronqué à la limite de Discord. Chaque notif en a un : sans texte, la
 * notification push sur téléphone arrive vide (l'image ne compte pas).
 */
export function embedTitle(text: string): string {
  return text.length <= TITLE_MAX ? text : `${text.slice(0, TITLE_MAX - 1)}…`
}
