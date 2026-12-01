import { ogMemberRoute, ogTestRoute } from "@/lib/constants/routes"
import type { DiscordMessage } from "../client"
import { BRAND_COLOR, embedTitle } from "./common"

/** Avatar, bannière et « Bienvenue … ! » sont dessinés sur l'image ; le titre pour la push. */
export function buildMemberJoinedMessage(
  data: { userId: string; userName: string },
  appUrl: string,
): DiscordMessage {
  const base = appUrl.replace(/\/$/, "")
  return {
    embeds: [
      {
        title: embedTitle(`Bienvenue à ${data.userName} !`),
        color: BRAND_COLOR,
        image: { url: base + ogMemberRoute(data.userId) },
      },
    ],
  }
}

/** Si l'image s'affiche, le webhook et les images OG fonctionnent. */
export function buildTestMessage(appUrl: string): DiscordMessage {
  const base = appUrl.replace(/\/$/, "")
  return {
    embeds: [
      {
        title: "Test du webhook",
        color: BRAND_COLOR,
        // Discord met les images en cache par URL : le test doit vraiment la recharger.
        image: { url: `${base}${ogTestRoute}?t=${Date.now()}` },
      },
    ],
  }
}
