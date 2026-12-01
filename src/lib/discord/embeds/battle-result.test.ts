import { describe, expect, it } from "vitest"
import type { StatsPeriod } from "@/lib/stats/periods"
import { buildBattleResultMessage } from "./battle-result"
import { BRAND_COLOR, RECORD_COLOR } from "./common"

const build = (a: number, b: number, period: StatsPeriod = "3m") =>
  buildBattleResultMessage(
    {
      a: { id: "u1", name: "Alice", points: a },
      b: { id: "u2", name: "Bob", points: b },
      period,
      day: "2026-10-22",
    },
    "https://run-together.app/",
  ).embeds[0]

describe("buildBattleResultMessage", () => {
  it("donne le score dans le titre, sous l'image du duel", () => {
    expect(build(6, 3)).toEqual({
      title: "Duel sur 3 mois : Alice 6 – 3 Bob",
      color: RECORD_COLOR,
      image: {
        url: "https://run-together.app/api/og/battle/u1/u2/3m?at=2026-10-22",
      },
    })
  })

  it("dit « depuis le début » pour toute la période", () => {
    expect(build(1, 2, "all").title).toBe(
      "Duel depuis le début : Alice 1 – 2 Bob",
    )
  })

  it("reste vert sur un match nul", () => {
    expect(build(1, 1).color).toBe(BRAND_COLOR)
  })
})
