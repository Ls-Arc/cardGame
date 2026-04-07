import { GameState } from "../enums/GameState";
import type { IDeck } from "../ports/IDeck";
import type { GameRules } from "../rules/GameRules";
import type { Card } from "./Card";
import type { Dealer } from "./Dealer";
import type { Player } from "./Player";

export class GameEngine {
  private state = GameState.NOT_STARTED;
  constructor(
    private readonly deck: IDeck,
    private readonly rules: GameRules,
    private readonly player: Player,
    private readonly dealer: Dealer
  ) {
  }

  start(): void {
    if (this.state !== GameState.NOT_STARTED) {
      throw new Error("Game already started");
    }
    this.deck.shuffle();
    this.state = GameState.IN_PROGRESS;
  }

  drawCard(): Card {
    if (this.state !== GameState.IN_PROGRESS) {
      throw new Error("Game not started");
    }

    const card = this.deck.draw();
    this.player.addCard(card);

    this.state = this.rules.onDraw({
      playerScore: this.player.getScore(),
      deckEmpty: this.deck.isEmpty()
    });

    return card;
  }

  stand(): void {
    if (this.state !== GameState.IN_PROGRESS) {
      throw new Error("Game not in progress");
    }

    this.dealer.playTurn(this.deck);

    this.state = this.rules.onStand({
      playerScore: this.player.getScore(),
      dealerScore: this.dealer.getScore()
    });
  }

  getPlayerHand(): readonly Card[] {
    return this.player.getHand()
  }

  getDealerHand(): readonly Card[] {
    return this.dealer.getHand()
  }

  getScore(): { dealer: number, player: number } {
    return {
      dealer: this.dealer.getScore(),
      player: this.player.getScore(),
    };
  }

  getState(): GameState {
    return this.state;
  }
}
