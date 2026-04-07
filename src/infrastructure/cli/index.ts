import { Deck } from "../../domain/entities/Deck";
import { GameEngine } from "../../domain/entities/GameEngine";
import { TwentyOneRules } from "../../domain/rules/TwentyOneRules";
import { Player } from "../../domain/entities/Player";
import { GameState } from "../../domain/enums/GameState";
import { Dealer } from "../../domain/entities/Dealer";
import { formatCardUnicode } from "./presenter";

const deck = new Deck();
const rules = new TwentyOneRules();
const player = new Player();
const dealer = new Dealer();

const game = new GameEngine(deck, rules, player, dealer);

game.start();

console.log("🎴 Juego iniciado");
console.log("Escribe 'd' para robar carta");
console.log("Escribe 's' para plantarte");
console.log("Escribe 'q' para salir");

process.stdin.setEncoding("utf-8");

process.stdin.on("data", (input) => {
  const command = input.trim() ?? "";

  if (command === "d") {
    try {
      const card = game.drawCard();
      console.log(`Robaste: ${formatCardUnicode(card)}`);
      console.log(`tu mazo: ${game.getPlayerHand().map(formatCardUnicode).join(", ")}`);
      console.log(`Score actual: ${game.getScore().player}`);
    } catch (err) {
      console.log("No puedes robar más cartas.");
    }
  }

  if (command === "s") {
    try {
      game.stand();
      console.log("Te plantaste.");
      console.log(`Mazo del dealer: ${game.getDealerHand().map(formatCardUnicode).join(", ")}`);
    } catch (err) {
      console.log("No puedes plantarte ahora.");
    }
  }

  if (command === "q") {
    console.log("Saliendo...");
    process.exit();
  }

  const state = game.getState();

  if (state === GameState.WON) {
    console.log("🎉 Ganaste!");
    // puntuacion del jugador y la del dealer en tabla
    console.table([
      { puntuacion: game.getScore().player, jugador: "Jugador" },
      { puntuacion: game.getScore().dealer, dealer: "Dealer" },
    ]);
    process.exit();
  }

  if (state === GameState.LOST) {
    console.log("💀 Perdiste!");
    console.table([
      { puntuacion: game.getScore().player, jugador: "Jugador" },
      { puntuacion: game.getScore().dealer, dealer: "Dealer" },
    ]);
    process.exit();
  }
});
