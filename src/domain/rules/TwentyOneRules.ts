import { GameState } from "../enums/GameState";
import type { DrawContext, GameRules, StandContext } from "./GameRules";

export class TwentyOneRules implements GameRules {
  private readonly limit = 21;

  onDraw(context: DrawContext): GameState {
    const { playerScore, deckEmpty } = context;

    if (playerScore > this.limit) {
      return GameState.LOST;
    }

    if (deckEmpty && playerScore <= this.limit) {
      return GameState.WON;
    }

    return GameState.IN_PROGRESS;
  }

  onStand(context: StandContext): GameState {
    const { playerScore, dealerScore } = context;

    if (playerScore > this.limit) {
      return GameState.LOST;
    }

    if (dealerScore > this.limit) {
      return GameState.WON;
    }

    if (dealerScore >= playerScore) {
      return GameState.LOST;
    }

    return GameState.WON;
  }
}
