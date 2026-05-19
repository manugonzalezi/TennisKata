import { IPlayer, Player } from './player';
import { TennisGame } from './TennisGame';

export class TennisGame1 implements TennisGame {
  private player1: IPlayer;
  private player2: IPlayer;

  constructor(player1Name: string, player2Name: string) {
    this.player1 = new Player(player1Name);
    this.player2 = new Player(player2Name);
  }

  /**
   * Adds a point to a scoring player
   * @param playerName of the scoring player
   */
  wonPoint(playerName: string): void {
    if (playerName === this.player1.name) {
      this.player1.score += 1;
    } else {
      this.player2.score += 1;
    }
  }

  /**
   * Form and @returns the complex string for the scoring state
   */
  getScore(): string {
    if (this.player1.score === this.player2.score) {
      return this.getDrawScore(this.player1.score);
    }
    if (this.player1.score >= 4 || this.player2.score >= 4) {
      return this.getLateScore();
    }
    return this.getFullEarlyScore();
  }

  /**
   * Forms the score description for a draw
   * @param score, the single value for both players
   * @returns the formed description
   */
  private getDrawScore(score: number): string {
    switch (score) {
      case 0:
        return 'Love-All';
      case 1:
        return 'Fifteen-All';
      case 2:
        return 'Thirty-All';
      default:
        return 'Deuce';
    }
  }

  /**
   * Forms the score description for a lat game situation
   * @param score of both players
   * @returns the formed description
   */
  private getLateScore(): string {
    const scoreDifference: number = this.player1.score - this.player2.score;
    if (scoreDifference === 1) {
      return `Advantage ${this.player1.name}`;
    }
    if (scoreDifference === -1) {
      return `Advantage ${this.player2.name}`;
    }
    if (scoreDifference >= 2) {
      return `Win for ${this.player1.name}`;
    }
    return `Win for ${this.player2.name}`;
  }

  /**
   * Form the full score description for non-draw non-advantage situations
   * @returns the concatenation of player score descriptions
   */
  private getFullEarlyScore(): string {
    const player1Description = this.getEarlyScoreDescription(this.player1.score);
    const player2Description = this.getEarlyScoreDescription(this.player2.score);
    return `${player1Description}-${player2Description}`;
  }

  /**
   * Assign the score description for a single player in non-draw non-advantage situations
   * @param score of a player
   * @returns score description
   */
  private getEarlyScoreDescription(score: number): string {
    switch (score) {
      case 0:
        return 'Love';
      case 1:
        return 'Fifteen';
      case 2:
        return 'Thirty';
      default:
        return 'Forty';
    }
  }
}
