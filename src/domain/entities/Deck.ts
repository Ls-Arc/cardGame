import type { Rank } from "../enums/Rank";
import type { Suit } from "../enums/Suit";
import type { IDeck } from "../ports/IDeck";
import { Card, RANK_DICT, SUIT_DICT } from "./Card";

export class Deck implements IDeck {
  private cards: Card[] = [];

  constructor() {
    this.initialize();
  }

  private initialize() {
    const ranks = Object.keys(RANK_DICT) as Rank[];
    const suits = Object.keys(SUIT_DICT) as Suit[];
    this.cards = [];

    for (const suit of suits) {
      for (const rank of ranks) {
        this.cards.push(new Card(rank, suit));
      }
    }
  }

  draw(): Card {
    if (this.isEmpty()) {
      throw new Error("Deck is empty");
    }

    return this.cards.shift()!;
  }

  shuffle(): void {
    // Fisher-Yates shuffle
    for (let i = this.cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.cards[i], this.cards[j]] = [this.cards[j], this.cards[i]];
    }
  }

  isEmpty(): boolean {
    return this.cards.length === 0;
  }

  remainingCards(): number {
    return this.cards.length;
  }

  snapshot(): readonly Card[] {
    return [...this.cards];
  }
}
