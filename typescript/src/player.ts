/**
 * Generic interface for a tennis player
 */
export interface IPlayer {
    name: string;
    score: number;
}

/**
 * Tennis player
 */
export class Player implements IPlayer {
    name: string;
    score: number;

    constructor(name: string) {
        this.name = name;
        this.score = 0;
    }
}