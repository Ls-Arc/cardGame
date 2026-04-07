import type { Card } from "../entities/Card";
import type { IDeck } from "../ports/IDeck";

export class DeckMock implements IDeck {
  constructor(private cards: Card[]) { }

  draw(): Card {
    const card = this.cards.shift();
    if (!card) throw new Error("Deck empty");
    return card;
  }

  shuffle(): void { }

  isEmpty(): boolean {
    return this.cards.length === 0;
  }
}
