import type { GameState } from "../enums/GameState";

interface DrawContext {
  playerScore: number
  deckEmpty: boolean
}

interface StandContext {
  playerScore: number
  dealerScore: number
}
export interface GameRules {
  onDraw(context: DrawContext): GameState
  onStand(context: StandContext): GameState
}
