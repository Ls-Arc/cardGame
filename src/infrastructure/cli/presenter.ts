import type { Card } from "../../domain/entities/Card"

const SUIT_BASE = {
  Spades: 0x1F0A0,
  Hearts: 0x1F0B0,
  Diamonds: 0x1F0C0,
  Clubs: 0x1F0D0
} as const

const RANK_OFFSET = {
  Ace: 0x1,
  Two: 0x2,
  Three: 0x3,
  Four: 0x4,
  Five: 0x5,
  Six: 0x6,
  Seven: 0x7,
  Eight: 0x8,
  Nine: 0x9,
  Ten: 0xA,
  Jack: 0xB,
  Queen: 0xD,
  King: 0xE
} as const

export function formatCardUnicode(card: Card): string {
  const base = SUIT_BASE[card.suit]
  const offset = RANK_OFFSET[card.rank]

  const codePoint = base + offset
  return String.fromCodePoint(codePoint)
}
