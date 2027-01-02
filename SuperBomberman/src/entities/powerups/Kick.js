import { PowerUp } from "./PowerUp.js";
import { SCORE } from "../../core/constants.js";

export class Kick extends PowerUp {
    onPickUp() {
        this._scene.itemSound.play();
        this._scene.scoreManager.add(SCORE.KICK);
        //empujar bomba más lejos
        this.disableBody(true, true);
    }
}