import type { Card } from "./Card";

export class Player {
  private score = 0;
  private hand: Card[] = [];

  addPoints(points: number): void {
    this.score += points;
  }

  addCard(card: Card): void {
    this.hand.push(card);
  }

  getHand(): Card[] {
    return [...this.hand];
  }

  getScore(): number {
    return this.hand.reduce((acc, card) => acc + card.numericValue, 0);
  }
}
