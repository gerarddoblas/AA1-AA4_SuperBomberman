import { PowerUp } from "./PowerUp.js";
import { SCORE } from "../../core/constants.js";

export class BombUp extends PowerUp {
    onPickUp() {
        this._scene.itemSound.play();
        this._scene.scoreManager.add(SCORE.BOMB_UP);
        this._scene.player._bombCount += 1;
        this.disableBody(true, true);
    }
}