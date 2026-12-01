import { describe, expect, it } from "vitest"
import { buildMemberJoinedMessage, buildTestMessage } from "./simple"

describe("buildMemberJoinedMessage", () => {
  it("souhaite la bienvenue dans le titre, sous la carte", () => {
    const e = buildMemberJoinedMessage(
      { userId: "u1", userName: "Alice" },
      "https://run-together.app/",
    ).embeds[0]
    expect(e.title).toBe("Bienvenue à Alice !")
    expect(e.footer).toBeUndefined()
    expect(e.image?.url).toBe("https://run-together.app/api/og/member/u1")
  })
})

describe("buildTestMessage", () => {
  it("a un titre et une image à URL unique pour forcer Discord à la recharger", () => {
    const e = buildTestMessage("https://run-together.app").embeds[0]
    expect(e.title).toBeTruthy()
    expect(e.image?.url).toMatch(
      /^https:\/\/run-together\.app\/api\/og\/test\?t=\d+$/,
    )
  })
})
