import { describe, expect, test } from "bun:test";
import { Deck } from "../entities/Deck";

describe("Deck", () => {
  test("should initialize with 52 cards", () => {
    const deck = new Deck();
    expect(deck.remainingCards()).toBe(52);
  });

  test("should reduce size when drawing", () => {
    const deck = new Deck();
    deck.draw();
    expect(deck.remainingCards()).toBe(51);
  });

  test("should throw when drawing empty deck", () => {
    const deck = new Deck();
    for (let i = 0; i < 52; i++) {
      deck.draw();
    }

    expect(() => deck.draw()).toThrow();
  });
});
