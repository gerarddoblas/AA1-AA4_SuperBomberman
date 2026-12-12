import { Manager } from "./Manager.js";

export class ScoreManager extends Manager {

    /**
     * @param {Phaser.Scene} _scene 
     * @param {number} _x 
     * @param {number} _y 
     * @param {number} _score
     */

    constructor(_scene, _x, _y) {
        super(_scene, _x, _y);
        this._scene = _scene;
        this._score = 0;
    }

    add(amount) {
        this._score += amount;
        console.log(this._score);
    }
}