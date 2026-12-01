import { describe, expect, it } from "vitest"
import { buildBadgeUnlockedMessage } from "./badge-unlocked"
import { RECORD_COLOR } from "./common"

const build = (names: string[]) =>
  buildBadgeUnlockedMessage(
    {
      runId: "run1",
      userName: "Alice",
      badges: names.map((name) => ({ name })),
    },
    "https://run-together.app/",
  ).embeds[0]

describe("buildBadgeUnlockedMessage", () => {
  it("nomme le badge dans le titre, sous l'image des badges", () => {
    expect(build(["Lève-tôt"])).toEqual({
      title: "Alice débloque le badge Lève-tôt",
      color: RECORD_COLOR,
      image: { url: "https://run-together.app/api/og/badges/run1" },
    })
  })

  it("liste plusieurs badges", () => {
    expect(build(["Lève-tôt", "Marathonien"]).title).toBe(
      "Alice débloque 2 badges : Lève-tôt, Marathonien",
    )
  })

  it("tronque le titre à 256 caractères", () => {
    const title = build(
      Array.from({ length: 40 }, (_, i) => `Badge ${i}`),
    ).title
    expect(title?.length).toBe(256)
    expect(title?.endsWith("…")).toBe(true)
  })
})
