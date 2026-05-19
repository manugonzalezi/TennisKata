import { IPlayer } from "./player";

export interface IGameState {
  player1: IPlayer;
  player2: IPlayer;

  getScoreDescription(): string;

  player1Scores(): IGameState;
  player2Scores(): IGameState;
}

export abstract class GameState implements IGameState {
  player1: IPlayer;
  player2: IPlayer;

  constructor(player1: IPlayer, player2: IPlayer) {
    this.player1 = player1;
    this.player2 = player2;
  }

  abstract getScoreDescription(): string;
  abstract player1Scores(): IGameState;
  abstract player2Scores(): IGameState;

  /**
 * Form the full score string for non-draw non-advantage situations
 * @returns the concatenation of player score descriptions
 */
  getFullLowScore(): string {
    const player1Description = this.getLowScoreDescription(this.player1.score);
    const player2Description = this.getLowScoreDescription(this.player2.score);
    return `${player1Description}-${player2Description}`;
  }

  /**
   * Assign the score description for a single player in non-draw non-advantage situations
   * @param score of a player
   * @returns score description
   */
  private getLowScoreDescription(score: number): string {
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

export class EarlyDrawState extends GameState {
  getScoreDescription(): string {
    switch (this.player1.score) {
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

  player1Scores(): IGameState {
    this.player1.score += 1;

    if (this.player1.score <= 3) {
      return new EarlyP1AdvantageState(this.player1, this.player2);
    } else {
      return new LateP1AdvantageState(this.player1, this.player2);
    }
  }

  player2Scores(): IGameState {
    this.player2.score += 1;

    if (this.player2.score <= 3) {
      return new EarlyP2AdvantageState(this.player1, this.player2);
    } else {
      return new LateP2AdvantageState(this.player1, this.player2);
    }
  }
}


export class EarlyP1AdvantageState extends GameState {
  getScoreDescription(): string {
    return this.getFullLowScore();
  }

  player1Scores(): IGameState {
    this.player1.score += 1;
    if (this.player1.score <= 3) {
      //STAY IN EARLY P1 ADVANTAGE
      return this;
    } else {
      //GO TO WIN
      return new WinState(this.player1, this.player2);
    }
  }

  player2Scores(): IGameState {
    this.player2.score += 1;
    if (this.player1.score === this.player2.score) {
      //GO TO EARLY DRAW
      return new EarlyDrawState(this.player1, this.player2);
    } else {
      //STAY IN EARLY P1 ADVANTAGE
      return this;
    }
  }
}

export class EarlyP2AdvantageState extends GameState {
  getScoreDescription(): string {
    return this.getFullLowScore();
  }

  player1Scores(): IGameState {
    this.player1.score += 1;
    if (this.player1.score === this.player2.score) {
      //GO TO EARLY DRAW
      return new EarlyDrawState(this.player1, this.player2);
    } else {
      //STAY IN EARLY P2 ADVANTAGE
      return this;
    }
  }

  player2Scores(): IGameState {
    this.player2.score += 1;
    if (this.player2.score <= 3) {
      //STAY IN EARLY P2 ADVANTAGE
      return this;
    } else {
      //GO TO WIN
      return new WinState(this.player1, this.player2);
    }
  }
}

export class LateDrawState extends GameState {
  getScoreDescription(): string {
    return 'Deuce';
  }

  player1Scores(): IGameState {
    //GO TO LATE P1 ADVANTAGE
    this.player1.score += 1;
    return new LateP1AdvantageState(this.player1, this.player2);
  }

  player2Scores(): IGameState {
    //GO TO LATE P2 ADVANTAGE
    this.player2.score += 1;
    return new LateP2AdvantageState(this.player1, this.player2);
  }
}

export class LateP1AdvantageState extends GameState {
  getScoreDescription(): string {
    return `Advantage ${this.player1.name}`;
  }

  player1Scores(): IGameState {
    //GO TO WIN (P1)
    this.player1.score += 1;
    return new WinState(this.player1, this.player2);
  }

  player2Scores(): IGameState {
    //GO TO LATE DRAW
    this.player2.score += 1;
    return new LateDrawState(this.player1, this.player2);
  }
}

export class LateP2AdvantageState extends GameState {
  getScoreDescription(): string {
    return `Advantage ${this.player2.name}`;
  }

  player1Scores(): IGameState {
    //GO TO LATE DRAW
    this.player1.score += 1;
    return new LateDrawState(this.player1, this.player2);
  }

  player2Scores(): IGameState {
    //GO TO WIN (P2)
    this.player2.score += 1;
    return new WinState(this.player1, this.player2);
  }
}


/**
 * FINAL STATE: WIN
 */
export class WinState extends GameState {
  getScoreDescription(): string {
    if (this.player1.score > this.player2.score) {
      return `Win for ${this.player1.name}`;
    } else {
      return `Win for ${this.player2.name}`;
    }
  }

  player1Scores(): IGameState {
    return this;
  }

  player2Scores(): IGameState {
    return this;
  }
}