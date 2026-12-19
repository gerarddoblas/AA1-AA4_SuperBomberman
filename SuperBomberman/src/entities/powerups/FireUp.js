import { PowerUp } from "./PowerUp.js";
import { SCORE } from "../../core/constants.js";

export class FireUp extends PowerUp {
    onPickUp() {
        this._scene.itemSound.play();
        this._scene.scoreManager.add(SCORE.FIRE_UP);
        this._scene.player._bombRadius += 1;
        this.disableBody(true, true);
    }
}