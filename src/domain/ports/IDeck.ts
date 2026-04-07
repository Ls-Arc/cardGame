import { type Card } from "../entities/Card";

export interface IDeck {
  draw(): Card;
  shuffle(): void;
  isEmpty(): boolean;
}
