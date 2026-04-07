import type { Rank } from "../enums/Rank";
import type { Suit } from "../enums/Suit";

export const RANK_DICT = {
  Ace: 1,
  Two: 2,
  Three: 3,
  Four: 4,
  Five: 5,
  Six: 6,
  Seven: 7,
  Eight: 8,
  Nine: 9,
  Ten: 10,
  Jack: 10,
  Queen: 10,
  King: 10,
} as const

export const SUIT_DICT = {
  Clubs: 1,
  Diamonds: 2,
  Hearts: 3,
  Spades: 4,
} as const;

export class Card {
  constructor(public rank: Rank, public suit: Suit) {
    if (!RANK_DICT[rank]) {
      throw new Error(`Invalid rank: ${rank}`);
    }
    if (!SUIT_DICT[suit]) {
      throw new Error(`Invalid suit: ${suit}`);
    }
  }

  get numericValue(): number {
    return RANK_DICT[this.rank];
  }

}
