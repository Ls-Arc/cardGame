import { describe, it, expect } from "bun:test";
import { Player } from "../entities/Player";
import { TwentyOneRules } from "../rules/TwentyOneRules";
import { GameEngine } from "../entities/GameEngine";
import { GameState } from "../enums/GameState";
import type { IDeck } from "../ports/IDeck";
import { Card } from "../entities/Card";
import { Dealer } from "../entities/Dealer";


/**
 * DeckMock determinístico para tests
 */
class DeckMock implements IDeck {
  constructor(private cards: Card[]) { }

  shuffle(): void {
    // no hace nada (control total en tests)
  }

  draw(): Card {
    const card = this.cards.shift();
    if (!card) throw new Error("Deck empty");
    return card;
  }

  isEmpty(): boolean {
    return this.cards.length === 0;
  }
}

describe("GameEngine - Single Player 21 mode", () => {

  function createGameWithCards(cards: Card[]) {
    const deck = new DeckMock(cards);
    const rules = new TwentyOneRules();
    const player = new Player();
    const dealer = new Dealer();

    return new GameEngine(deck, rules, player, dealer);
  }

  it("should start in NOT_STARTED state", () => {
    const game = createGameWithCards([]);
    expect(game.getState()).toBe(GameState.NOT_STARTED);
  });

  it("should not allow draw before start", () => {
    const game = createGameWithCards([]);
    expect(() => game.drawCard()).toThrow();
  });

  it("should not allow stand before start", () => {
    const game = createGameWithCards([]);
    expect(() => game.stand()).toThrow();
  });

  it("should change state to IN_PROGRESS on start", () => {
    const game = createGameWithCards([]);
    game.start();
    expect(game.getState()).toBe(GameState.IN_PROGRESS);
  });

  it("should not allow starting twice", () => {
    const game = createGameWithCards([]);
    game.start();
    expect(() => game.start()).toThrow();
  });

  it("should win if deck ends without exceeding 21 and dealer has 8 points", () => {
    const cards = [
      new Card("Five", "Hearts"),   // 5
      new Card("Six", "Spades"),    // 6
      new Card("Seven", "Clubs"),   // 7  → total 18
      new Card("Eight", "Diamonds"), // 8
    ];

    const game = createGameWithCards(cards);

    game.start();
    game.drawCard();
    game.drawCard();
    game.drawCard();
    game.stand();

    expect(game.getScore().player).toBe(18);
    expect(game.getState()).toBe(GameState.WON);
  });

  it("should lose if score exceeds 21", () => {
    const cards = [
      new Card("King", "Hearts"),   // 10
      new Card("Queen", "Spades"),  // 10 → 20
      new Card("Two", "Clubs"),     // 2  → 22
    ];

    const game = createGameWithCards(cards);

    game.start();
    game.drawCard();
    game.drawCard();
    game.drawCard();

    expect(game.getState()).toBe(GameState.LOST);
  });

  it("should lost when standing with score <= 21 and dealer score > 21", () => {
    const cards = [
      new Card("Five", "Hearts"),   // 5
      new Card("Six", "Spades"),    // 6
    ];

    const game = createGameWithCards(cards);

    game.start();
    game.drawCard(); // 5
    game.stand();

    expect(game.getState()).toBe(GameState.LOST);
  });

  it("should lose when standing over 21", () => {
    const cards = [
      new Card("King", "Hearts"),   // 10
      new Card("Queen", "Spades"),  // 10 → 20
      new Card("Two", "Clubs"),     // 2  → 22
      new Card("Three", "Diamonds"), // 3 → 25
    ];

    const game = createGameWithCards(cards);
    game.start();
    game.drawCard();
    game.drawCard();
    game.drawCard();

    expect(game.getState()).toBe(GameState.LOST);
  });

  it("should not allow draw after game finished", () => {
    const cards = [
      new Card("King", "Hearts"),
      new Card("Queen", "Spades"),
    ];

    const game = createGameWithCards(cards);

    game.start();
    game.drawCard();
    game.drawCard(); // pierde aquí

    expect(() => game.drawCard()).toThrow();
  });

});
