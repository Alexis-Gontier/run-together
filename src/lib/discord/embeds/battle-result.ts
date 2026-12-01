import { ogBattleRoute } from "@/lib/constants/routes"
import { STATS_PERIODS, type StatsPeriod } from "@/lib/stats/periods"
import type { DiscordMessage } from "../client"
import { BRAND_COLOR, embedTitle, RECORD_COLOR } from "./common"

export type BattleResultData = {
  /** `a` = celui qui publie. */
  a: { id: string; name: string; points: number }
  b: { id: string; name: string; points: number }
  period: StatsPeriod
  /** Jour de publication (yyyy-MM-dd) : la période se termine ce jour-là. */
  day: string
}

/** « sur 3 mois », « sur 30 j » ; « depuis le début » pour `all`. */
function periodLabel(period: StatsPeriod): string {
  if (period === "all") return "depuis le début"
  const label = STATS_PERIODS.find((p) => p.value === period)?.label ?? period
  return `sur ${label}`
}

/**
 * Noms, score et chaque ligne du duel sont dessinés sur l'image. Le titre donne le score
 * pour la notification push.
 */
export function buildBattleResultMessage(
  data: BattleResultData,
  appUrl: string,
): DiscordMessage {
  const base = appUrl.replace(/\/$/, "")
  const { a, b } = data
  return {
    embeds: [
      {
        title: embedTitle(
          `Duel ${periodLabel(data.period)} : ${a.name} ${a.points} – ${b.points} ${b.name}`,
        ),
        color: a.points === b.points ? BRAND_COLOR : RECORD_COLOR,
        image: { url: base + ogBattleRoute(a.id, b.id, data.period, data.day) },
      },
    ],
  }
}
