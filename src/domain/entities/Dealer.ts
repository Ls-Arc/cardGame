import { Player } from "./Player";
import type { IDeck } from "../ports/IDeck";

export class Dealer extends Player {

  playTurn(deck: IDeck): void {
    while (this.getScore() < 17 && !deck.isEmpty()) {
      const card = deck.draw();
      this.addCard(card);
    }
  }

}
