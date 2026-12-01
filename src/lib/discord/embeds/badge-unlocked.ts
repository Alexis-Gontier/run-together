import { ogBadgesRoute } from "@/lib/constants/routes"
import type { DiscordMessage } from "../client"
import { embedTitle, RECORD_COLOR } from "./common"

/**
 * Un message par course : le coureur et les badges (nom, catégorie, description) sont
 * dessinés sur l'image, avec « + N autres » au-delà de `OG_MAX_BADGES`. Le titre les nomme
 * pour la notification push.
 */
export function buildBadgeUnlockedMessage(
  data: { runId: string; userName: string; badges: { name: string }[] },
  appUrl: string,
): DiscordMessage {
  const base = appUrl.replace(/\/$/, "")
  const n = data.badges.length
  const names = data.badges.map((b) => b.name).join(", ")
  return {
    embeds: [
      {
        title: embedTitle(
          n === 1
            ? `${data.userName} débloque le badge ${names}`
            : `${data.userName} débloque ${n} badges : ${names}`,
        ),
        color: RECORD_COLOR,
        image: { url: base + ogBadgesRoute(data.runId) },
      },
    ],
  }
}
