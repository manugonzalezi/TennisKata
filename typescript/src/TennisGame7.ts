import { EarlyDrawState, IGameState } from './gameState';
import { IPlayer, Player } from './player';
import { TennisGame } from './TennisGame';

export class TennisGame7 implements TennisGame {
  private player1: IPlayer;
  private player2: IPlayer;

  private gameState: IGameState;

  constructor(player1Name: string, player2Name: string) {
    this.player1 = new Player(player1Name);
    this.player2 = new Player(player2Name);

    this.gameState = new EarlyDrawState(this.player1, this.player2);
  }

  /**
   * Adds a point to a scoring player
   * @param playerName of the scoring player
   */
  wonPoint(playerName: string): void {
    if (playerName === this.player1.name) {
      this.gameState = this.gameState.player1Scores();
    } else {
      this.gameState = this.gameState.player2Scores();
    }
  }

  /**
   * Form and @returns the complex string for the scoring state
   */
  getScore(): string {
    return this.gameState.getScoreDescription();
  }
}
